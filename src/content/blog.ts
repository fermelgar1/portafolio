/**
 * Blog en Markdown: `content/blog/{locale}/{slug}.md` con frontmatter YAML.
 * Mismo slug en ambos idiomas = misma entrada traducida.
 *
 * El frontmatter se valida con zod (el build falla si no cumple) y se exporta a
 * `content/blog.schema.json` con `npm run content` para que el CMS genere el formulario.
 * El cuerpo es Markdown GFM renderizado a HTML en build; el HTML crudo se escapa.
 * Las imágenes del cuerpo (`![alt](https://cms…/media/…)`) las procesa `scripts/media.mjs`
 * y se renderizan como `<picture>` optimizado desde el manifiesto (nunca con la URL del CMS).
 *
 * Solo importa paquetes (sin alias `@/`) para que `scripts/content.mjs` lo cargue con Node.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Marked } from "marked";
import { parse as parseYaml } from "yaml";
import { z } from "zod";
import { image } from "./image.ts";
import { getMedia } from "./media.ts";

export const slugPattern = /^[a-z0-9-]+$/;

export const blogFrontmatterSchema = z
  .object({
    title: z.string().trim().min(1).max(110).meta({ title: "Título", widget: "input" }),
    description: z
      .string()
      .trim()
      .min(1)
      .max(200)
      .meta({ title: "Descripción", description: "Meta descripción y resumen en el índice.", widget: "textarea" }),
    date: z.iso.date().meta({ title: "Fecha de publicación", description: "AAAA-MM-DD", widget: "date" }),
    updated: z.iso.date().optional().meta({ title: "Última actualización", description: "AAAA-MM-DD", widget: "date" }),
    draft: z.boolean().default(false).meta({ title: "Borrador", description: "No se publica ni aparece en el sitemap." }),
    tags: z.array(z.string().trim().min(1)).optional().meta({ title: "Etiquetas" }),
    image: image("Portada", "Opcional. También og:image de la entrada (ideal 1200×630).").optional(),
  })
  .strict()
  .meta({ title: "Entrada del blog" });

export type BlogFrontmatter = z.infer<typeof blogFrontmatterSchema>;

export interface BlogPost extends BlogFrontmatter {
  slug: string;
  locale: string;
  /** Markdown original (para llms-full.txt). */
  body: string;
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Ancho del cuerpo del artículo (`.prose` en `[lang]/blog/[slug]`). */
const BODY_IMAGE_SIZES = "(min-width: 768px) 728px, calc(100vw - 2.5rem)";

const markdown = new Marked({
  gfm: true,
  // La página ya tiene <h1> (título): un `#` en el cuerpo se renderiza como <h2>.
  walkTokens(token) {
    if (token.type === "heading") token.depth = Math.max(token.depth, 2);
    if ((token.type === "link" || token.type === "image") && /^\s*(javascript|vbscript|data):/i.test(token.href)) {
      token.href = "#";
    }
  },
  renderer: {
    // Sin HTML crudo: se muestra como texto.
    html: ({ text }) => escapeHtml(text),
    // Imagen del CMS → <picture> con las variantes del manifiesto (falla si no está procesada).
    image({ href, title, text }) {
      const media = getMedia(href);
      const sizes = BODY_IMAGE_SIZES;
      return (
        `<picture>` +
        `<source type="image/avif" srcset="${media.srcset.avif}" sizes="${sizes}">` +
        `<source type="image/webp" srcset="${media.srcset.webp}" sizes="${sizes}">` +
        `<img src="${media.src}" alt="${escapeHtml(text)}"${title ? ` title="${escapeHtml(title)}"` : ""}` +
        ` width="${media.width}" height="${media.height}" sizes="${sizes}" loading="lazy" decoding="async">` +
        `</picture>`
      );
    },
  },
});

/** URLs de las imágenes del cuerpo Markdown (incluye las de referencia `![alt][id]`). */
export function bodyImageUrls(body: string): string[] {
  const urls: string[] = [];
  markdown.walkTokens(markdown.lexer(body), (token) => {
    if (token.type === "image") urls.push(token.href);
  });
  return [...new Set(urls)];
}

/** Markdown con las URLs de imagen reemplazadas (p. ej. por las del propio sitio en llms-full.txt). */
export function replaceImageUrls(body: string, map: (url: string) => string) {
  return bodyImageUrls(body).reduce((md, url) => md.split(url).join(map(url)), body);
}

const rendered = new WeakMap<BlogPost, string>();

/** HTML del cuerpo. Se renderiza al usarlo (requiere el manifiesto de `npm run media`). */
export function renderPost(post: BlogPost): string {
  let html = rendered.get(post);
  if (html === undefined) {
    html = markdown.parse(post.body, { async: false });
    rendered.set(post, html);
  }
  return html;
}

const frontmatterPattern = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;

/** Parsea y valida un archivo `.md`. Lanza un error legible si no cumple el contrato. */
export function parsePost(source: string, file: string) {
  const match = frontmatterPattern.exec(source);
  if (!match) throw new Error(`${file}: falta el frontmatter (--- ... ---)`);
  const result = blogFrontmatterSchema.safeParse(parseYaml(match[1]) ?? {});
  if (!result.success) throw new Error(`${file} no cumple el esquema:\n${z.prettifyError(result.error)}`);
  const body = match[2].trim();
  if (!body) throw new Error(`${file}: el cuerpo está vacío`);
  return { ...result.data, body };
}

export const blogDir = (locale: string) => join(process.cwd(), "content", "blog", locale);

const cache = new Map<string, BlogPost[]>();

/** Todas las entradas de un idioma (incluye borradores), más recientes primero. */
export function loadPosts(locale: string): BlogPost[] {
  const cached = cache.get(locale);
  if (cached) return cached;
  const dir = blogDir(locale);
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".md")) : [];
  const posts = files
    .map((file) => {
      const slug = file.slice(0, -3);
      const path = `content/blog/${locale}/${file}`;
      if (!slugPattern.test(slug)) throw new Error(`${path}: el slug debe cumplir ${slugPattern}`);
      return { slug, locale, ...parsePost(readFileSync(join(dir, file), "utf8"), path) };
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
  cache.set(locale, posts);
  return posts;
}

/** Entradas publicadas (sin borradores). */
export function getPosts(locale: string): BlogPost[] {
  return loadPosts(locale).filter((p) => !p.draft);
}

export function getPost(locale: string, slug: string): BlogPost | undefined {
  return getPosts(locale).find((p) => p.slug === slug);
}

/** Idiomas en los que existe (publicada) la entrada `slug`. */
export function postLocales<L extends string>(locales: readonly L[], slug: string): L[] {
  return locales.filter((l) => getPost(l, slug));
}

/** Markdown con encabezados bajados `levels` niveles (respeta bloques de código), para anidarlo en llms-full.txt. */
export function demoteHeadings(md: string, levels: number) {
  let fenced = false;
  return md
    .split("\n")
    .map((line) => {
      if (/^\s*(```|~~~)/.test(line)) fenced = !fenced;
      if (fenced) return line;
      return line.replace(/^(#{1,6})(?=\s)/, (h) => "#".repeat(Math.min(h.length + levels, 6)));
    })
    .join("\n");
}

/** Fecha `AAAA-MM-DD` legible en el idioma (`es-MX` → "27 de noviembre de 2026"). */
export function formatDate(date: string, languageTag: string) {
  return new Intl.DateTimeFormat(languageTag, { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
}
