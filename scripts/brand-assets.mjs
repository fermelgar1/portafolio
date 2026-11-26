/**
 * Genera los assets de identidad a partir de SVG (sin dependencias extra: usa
 * `sharp`, que ya trae Next). Ejecutar tras cambiar colores o textos de marca:
 *
 *   npm run brand
 *
 * Salidas:
 *   src/app/icon.svg        favicon vectorial (navegadores modernos)
 *   src/app/favicon.ico     16/32/48 px (respaldo para navegadores viejos/buscadores)
 *   src/app/apple-icon.png  180 px (iOS, pantalla de inicio)
 *   public/og-image.png     1200x630 ES
 *   public/og-image-en.png  1200x630 EN
 *   public/brand/logo.svg, logo-mono.svg   isotipo a color / una tinta (descargas, imprenta)
 *   public/brand/avatar.png                800x800 (redes; seguro para recorte circular)
 *   public/brand/banner-linkedin.png       1584x396
 *   public/brand/banner-upwork.png         1000x750 (portada de portafolio/Project Catalog)
 *   public/brand/email-signature.png       600x160 (mostrar a 300x80; URL pública para la firma)
 *
 * Colores: src/config/theme.config.ts · Geometría del logo: src/config/logo.config.ts
 * (Node ≥22.18 importa .ts). Para el Sitio B: cambiar esos dos configs y los textos de abajo.
 */
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { themeConfig } from "../src/config/theme.config.ts";
import { logoConfig, tilePath, dotPath } from "../src/config/logo.config.ts";

const { colors, brandScale } = themeConfig;
const BRAND = {
  surface: colors.surface,
  surfaceRaised: colors.surfaceRaised,
  line: colors.line,
  ink: colors.ink,
  inkMuted: colors.inkMuted,
  brand: colors.brand,
  brandDark: brandScale[800],
  accent: colors.accent,
  brandInk: colors.brandInk,
  dot: brandScale[200],
};

const OG = {
  es: {
    name: "Fernando Melgar",
    tagline: "Páginas web y Google para negocios",
    lines: ["Que te encuentren en Google,", "Google Maps y ChatGPT"],
    foot: "Arandas, Jalisco · MX / US / CA",
  },
  en: {
    name: "Fernando Melgar",
    tagline: "Websites and Google for local businesses",
    lines: ["Get found on Google,", "Google Maps and ChatGPT"],
    foot: "Arandas, Jalisco · MX / US / CA",
  },
};

/** Textos de banners y firma (EN: Upwork y LinkedIn se leen en EE. UU.). */
const SOCIAL = {
  promise: "Te acerco a tus clientes donde te buscan.",
  promiseEn: "Websites and Google for local businesses",
  signatureRole: "Páginas web y Google para negocios",
};

const FONT = "Helvetica Neue, Helvetica, Arial, sans-serif";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const { tile, letters, dot } = logoConfig;

/** Isotipo (rejilla 64): mismo dibujo que <Logo variant="mark" />. */
const iconBody = `<rect width="${tile.size}" height="${tile.size}" rx="${tile.radius}" fill="${BRAND.brand}"/><path d="${letters}" fill="${BRAND.brandInk}"/><circle cx="${dot.cx}" cy="${dot.cy}" r="${dot.r}" fill="${BRAND.dot}"/>`;
/** Versión una tinta: letras y punto calados. */
const monoBody = (fill) => `<path fill-rule="evenodd" fill="${fill}" d="${tilePath}${letters}${dotPath}"/>`;

const iconSvg = (size = 64, body = iconBody) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${logoConfig.viewBox}" width="${size}" height="${size}">${body}</svg>`;

/** Isotipo colocado en (x, y) con lado `size`. */
const markAt = (x, y, size, body = iconBody) =>
  `<g transform="translate(${x} ${y}) scale(${size / tile.size})">${body}</g>`;

/** Avatar: fondo de marca a sangre, iniciales al centro (cabe en círculo), sin esquinas. */
function avatarSvg() {
  const S = 800;
  const scale = (S * 0.55) / 46; // letras (46 u de ancho) al 55 % del lado
  // Centro óptico de letras + punto en la rejilla 64: (33, 33).
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}">
<rect width="${S}" height="${S}" fill="${BRAND.brand}"/>
<g transform="translate(${S / 2} ${S / 2}) scale(${scale}) translate(-33 -33)"><path d="${letters}" fill="${BRAND.brandInk}"/>
<circle cx="${dot.cx}" cy="${dot.cy}" r="${dot.r}" fill="${BRAND.dot}"/></g></svg>`;
}

function bannerSvg(w, h, { title, subtitle, markSize, pad }) {
  const textX = pad + markSize + markSize * 0.35;
  const cy = h / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<rect width="${w}" height="${h}" fill="${BRAND.surface}"/>
<rect x="0" y="${h - 10}" width="${w}" height="10" fill="${BRAND.brand}"/>
${markAt(pad, cy - markSize / 2, markSize)}
<g font-family="${FONT}">
<text x="${textX}" y="${cy - markSize * 0.06}" font-size="${markSize * 0.42}" font-weight="700" fill="${BRAND.ink}">${esc(title)}</text>
<text x="${textX}" y="${cy + markSize * 0.36}" font-size="${markSize * 0.22}" font-weight="600" fill="${BRAND.accent}">${esc(subtitle)}</text>
</g></svg>`;
}

function ogSvg(t) {
  const lines = t.lines
    .map((l, i) => `<text x="120" y="${372 + i * 56}" font-size="44" fill="${BRAND.ink}">${esc(l)}</text>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="${BRAND.surface}"/>
<rect x="0" y="500" width="1200" height="130" fill="${BRAND.surfaceRaised}"/>
<rect x="0" y="500" width="1200" height="1" fill="${BRAND.line}"/>
<g transform="translate(120 96) scale(1.125)">${iconBody}</g>
<g font-family="${FONT}">
<text x="120" y="248" font-size="76" font-weight="700" fill="${BRAND.ink}">${esc(t.name)}</text>
<text x="120" y="302" font-size="38" font-weight="600" fill="${BRAND.accent}">${esc(t.tagline)}</text>
${lines}
<text x="120" y="574" font-size="26" fill="${BRAND.inkMuted}">${esc(t.foot)}</text>
</g>
<rect x="0" y="0" width="12" height="630" fill="${BRAND.brand}"/>
</svg>`;
}

/** ICO con payload PNG (válido desde Windows Vista; todos los navegadores lo leen). */
async function ico(sizes) {
  const pngs = await Promise.all(sizes.map((s) => sharp(Buffer.from(iconSvg(s))).png().toBuffer()));
  const header = Buffer.alloc(6 + 16 * sizes.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(sizes.length, 4);
  let offset = header.length;
  sizes.forEach((s, i) => {
    const e = 6 + i * 16;
    header.writeUInt8(s >= 256 ? 0 : s, e);
    header.writeUInt8(s >= 256 ? 0 : s, e + 1);
    header.writeUInt16LE(1, e + 4);
    header.writeUInt16LE(32, e + 6);
    header.writeUInt32LE(pngs[i].length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += pngs[i].length;
  });
  return Buffer.concat([header, ...pngs]);
}

await mkdir("public/brand", { recursive: true });
await Promise.all([
  writeFile("public/brand/logo.svg", iconSvg(256)),
  writeFile("public/brand/logo-mono.svg", iconSvg(256, monoBody(BRAND.ink))),
  sharp(Buffer.from(avatarSvg())).png({ compressionLevel: 9 }).toFile("public/brand/avatar.png"),
  sharp(Buffer.from(bannerSvg(1584, 396, { title: OG.es.name, subtitle: SOCIAL.promise, markSize: 150, pad: 568 })))
    .png({ compressionLevel: 9 })
    .toFile("public/brand/banner-linkedin.png"),
  sharp(Buffer.from(bannerSvg(1000, 750, { title: OG.en.name, subtitle: SOCIAL.promiseEn, markSize: 140, pad: 60 })))
    .png({ compressionLevel: 9 })
    .toFile("public/brand/banner-upwork.png"),
  sharp(Buffer.from(bannerSvg(600, 160, { title: OG.es.name, subtitle: SOCIAL.signatureRole, markSize: 88, pad: 16 }).replace(/<rect x="0" y="150"[^>]*\/>/, "")))
    .png({ compressionLevel: 9 })
    .toFile("public/brand/email-signature.png"),
  writeFile("src/app/icon.svg", iconSvg()),
  ico([16, 32, 48]).then((b) => writeFile("src/app/favicon.ico", b)),
  // iOS no respeta transparencia: el icono ya es un cuadrado lleno.
  sharp(Buffer.from(iconSvg(180))).png().toFile("src/app/apple-icon.png"),
  sharp(Buffer.from(ogSvg(OG.es))).png({ compressionLevel: 9 }).toFile("public/og-image.png"),
  sharp(Buffer.from(ogSvg(OG.en))).png({ compressionLevel: 9 }).toFile("public/og-image-en.png"),
]);
console.log("Assets de marca generados.");
