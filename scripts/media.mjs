/**
 * Imágenes del CMS → archivos estáticos optimizados. Corre en `prebuild` y `predev`.
 *
 * 1. Recorre `content/{locale}.json` y el frontmatter del blog guiado por el JSON Schema:
 *    toma cada campo con `widget: "image"`, más las imágenes del cuerpo Markdown (`![alt](url)`).
 * 2. Valida que la URL sea `${CMS_MEDIA_ORIGIN}/media/…` (si no, falla el build).
 * 3. Descarga a `.cache/media/src/` (las URLs son inmutables: si ya está, no se vuelve a bajar).
 * 4. Genera con sharp AVIF/WebP en varios anchos + un JPEG para og:image en `.cache/media/out/`
 *    (también cacheado) y copia lo usado a `public/media/`.
 * 5. Escribe el manifiesto `.cache/media-manifest.json` ({ url → { width, height, srcset… } })
 *    que lee `<CmsImage>`.
 *
 *   npm run media
 */
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import sharp from "sharp";
import { z } from "zod";
import { siteContentSchema } from "../src/content/schema.ts";
import { blogFrontmatterSchema, bodyImageUrls, loadPosts } from "../src/content/blog.ts";

const root = new URL("../", import.meta.url);
const path = (p) => new URL(p, root).pathname;
for (const file of [".env.local", ".env"]) if (existsSync(path(file))) process.loadEnvFile(path(file));

const WIDTHS = [320, 640, 960, 1280, 1920];
const MAX_WIDTH = 2560;
const OG_WIDTH = 1200;
const FORMATS = { avif: { quality: 50 }, webp: { quality: 75 } };

const cacheDir = path(".cache/media/");
const publicDir = path("public/media/");
const manifestPath = path(".cache/media-manifest.json");

/** Recorre datos + JSON Schema en paralelo y devuelve las URLs de los campos de imagen. */
function collect(schema, data, where, out) {
  if (!schema || data == null) return out;
  if (schema.widget === "image" && typeof data === "string") out.push({ url: data, where });
  for (const sub of [...(schema.anyOf ?? []), ...(schema.oneOf ?? []), ...(schema.allOf ?? [])]) collect(sub, data, where, out);
  if (schema.properties && typeof data === "object" && !Array.isArray(data)) {
    for (const [key, sub] of Object.entries(schema.properties)) collect(sub, data[key], `${where}.${key}`, out);
  }
  if (schema.items && Array.isArray(data)) data.forEach((item, i) => collect(schema.items, item, `${where}[${i}]`, out));
  return out;
}

const cms = JSON.parse(readFileSync(path("cms.config.json"), "utf8"));
const contentSchema = z.toJSONSchema(siteContentSchema);
const blogSchema = z.toJSONSchema(blogFrontmatterSchema, { io: "input" });
const refs = [];
for (const locale of cms.locales) {
  const file = `content/${locale}.json`;
  collect(contentSchema, JSON.parse(readFileSync(path(file), "utf8")), file, refs);
  // Incluye borradores: así se validan antes de publicarse.
  for (const post of loadPosts(locale)) {
    const where = `content/blog/${locale}/${post.slug}.md`;
    collect(blogSchema, post, where, refs);
    for (const url of bodyImageUrls(post.body)) refs.push({ url, where: `${where} (cuerpo)` });
  }
}

const urls = [...new Set(refs.map((r) => r.url))];
rmSync(publicDir, { recursive: true, force: true });
if (!urls.length) {
  mkdirSync(path(".cache/"), { recursive: true });
  writeFileSync(manifestPath, "{}\n");
  console.log("✓ media: sin imágenes del CMS");
  process.exit(0);
}

// Validación de origen: solo el CMS configurado.
const origin = process.env.CMS_MEDIA_ORIGIN?.replace(/\/+$/, "");
const invalid = refs.filter(({ url }) => {
  try {
    const u = new URL(url);
    return !origin || u.origin !== new URL(origin).origin || !u.pathname.startsWith("/media/");
  } catch {
    return true;
  }
});
if (invalid.length) {
  console.error(
    origin
      ? `✗ media: URLs fuera de ${origin}/media/:`
      : "✗ media: hay imágenes del CMS pero falta CMS_MEDIA_ORIGIN (ver .env.example):",
  );
  for (const { url, where } of invalid) console.error(`  ${where}: ${url}`);
  process.exit(1);
}

mkdirSync(`${cacheDir}src`, { recursive: true });
mkdirSync(`${cacheDir}out`, { recursive: true });
mkdirSync(publicDir, { recursive: true });

/** Escribe vía archivo temporal para no dejar cachés corruptas si el proceso se corta. */
async function writeAtomic(file, write) {
  await write(`${file}.tmp`);
  renameSync(`${file}.tmp`, file);
}

async function download(url, file) {
  if (existsSync(file)) return "caché";
  const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  await sharp(buffer).metadata(); // falla si no es una imagen válida
  await writeAtomic(file, async (tmp) => writeFileSync(tmp, buffer));
  return "descargada";
}

async function variant(input, name, render) {
  const file = `${cacheDir}out/${name}`;
  if (!existsSync(file)) await writeAtomic(file, (tmp) => render(sharp(input)).toFile(tmp));
  copyFileSync(file, `${publicDir}${name}`);
  return `/media/${name}`;
}

const manifest = {};
let failed = false;
for (const url of urls) {
  const id = createHash("sha256").update(url).digest("hex").slice(0, 16);
  const original = `${cacheDir}src/${id}`;
  try {
    const status = await download(url, original);
    const meta = await sharp(original).metadata();
    const { width: w0, height: h0 } = meta.autoOrient ?? meta;
    const top = Math.min(w0, MAX_WIDTH);
    const widths = [...WIDTHS.filter((w) => w < top), top];
    const height = (w) => Math.round((h0 * w) / w0);

    const srcset = {};
    let src;
    for (const [format, options] of Object.entries(FORMATS)) {
      const entries = [];
      for (const w of widths) {
        const file = await variant(original, `${id}-${w}.${format}`, (img) =>
          img.autoOrient().resize({ width: w })[format](options),
        );
        entries.push(`${file} ${w}w`);
        if (format === "webp") src = file;
      }
      srcset[format] = entries.join(", ");
    }
    const ogW = Math.min(w0, OG_WIDTH);
    const og = await variant(original, `${id}-og.jpg`, (img) =>
      img.autoOrient().resize({ width: ogW }).flatten({ background: "#ffffff" }).jpeg({ quality: 82, mozjpeg: true }),
    );
    manifest[url] = { width: w0, height: h0, src, srcset, og: { src: og, width: ogW, height: height(ogW) } };
    console.log(`✓ media ${id} (${status}, ${w0}×${h0}, ${widths.length} anchos)`);
  } catch (error) {
    failed = true;
    const where = refs.filter((r) => r.url === url).map((r) => r.where).join(", ");
    console.error(`✗ media: no se pudo procesar ${url} (${where}): ${error.message}`);
  }
}
if (failed) process.exit(1);

writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
console.log(`✓ media: ${urls.length} imagen(es) → public/media/`);
