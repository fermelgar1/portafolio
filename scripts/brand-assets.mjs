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
 *
 * Para el Sitio B: editar BRAND y OG abajo (mantener en sync con theme.config.ts
 * y site.config.ts) y volver a correr el script.
 */
import { writeFile } from "node:fs/promises";
import sharp from "sharp";

const BRAND = {
  surface: "#0b1020",
  ink: "#eef2fb",
  inkMuted: "#a9b4cc",
  brand: "#2563eb",
  brandLight: "#3b82f6",
  accent: "#22d3ee",
  monogram: "FM",
};

const OG = {
  es: {
    name: "Fernando Melgar",
    tagline: "Visibilidad Omnicanal",
    lines: ["Que te encuentren en Google,", "Google Maps y ChatGPT"],
    foot: "Arandas, Jalisco · MX / US / CA",
  },
  en: {
    name: "Fernando Melgar",
    tagline: "Omnichannel Visibility",
    lines: ["Get found on Google,", "Google Maps and ChatGPT"],
    foot: "Arandas, Jalisco · MX / US / CA",
  },
};

const FONT = "Helvetica Neue, Helvetica, Arial, sans-serif";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const iconGradient = `<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${BRAND.brandLight}"/><stop offset="1" stop-color="${BRAND.brand}"/></linearGradient>`;

/** Monograma (viewBox 64): cuadrado redondeado con degradado de marca + iniciales + punto acento. */
const iconBody = `<rect width="64" height="64" rx="14" fill="url(#g)"/>
<text x="31" y="43" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="29" letter-spacing="-1.5" fill="#fff">${BRAND.monogram}</text>
<circle cx="51" cy="51" r="4.5" fill="${BRAND.accent}"/>`;

const iconSvg = (size = 64) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}"><defs>${iconGradient}</defs>${iconBody}</svg>`;

function ogSvg(t) {
  const lines = t.lines
    .map((l, i) => `<text x="120" y="${372 + i * 56}" font-size="44" fill="${BRAND.ink}">${esc(l)}</text>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs>
${iconGradient}
<radialGradient id="glow" cx="0.85" cy="0" r="0.75"><stop offset="0" stop-color="${BRAND.brand}" stop-opacity="0.35"/><stop offset="1" stop-color="${BRAND.surface}" stop-opacity="0"/></radialGradient>
<linearGradient id="bar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${BRAND.accent}"/><stop offset="1" stop-color="${BRAND.brand}"/></linearGradient>
</defs>
<rect width="1200" height="630" fill="${BRAND.surface}"/>
<rect width="1200" height="630" fill="url(#glow)"/>
<g transform="translate(120 96) scale(1.125)">${iconBody}</g>
<g font-family="${FONT}">
<text x="120" y="248" font-size="76" font-weight="700" fill="${BRAND.ink}">${esc(t.name)}</text>
<text x="120" y="302" font-size="38" font-weight="600" fill="${BRAND.accent}">${esc(t.tagline)}</text>
${lines}
<text x="120" y="540" font-size="26" fill="${BRAND.inkMuted}">${esc(t.foot)}</text>
</g>
<rect x="0" y="0" width="12" height="630" fill="url(#bar)"/>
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

await Promise.all([
  writeFile("src/app/icon.svg", iconSvg()),
  ico([16, 32, 48]).then((b) => writeFile("src/app/favicon.ico", b)),
  // iOS no respeta transparencia: el icono ya es un cuadrado lleno.
  sharp(Buffer.from(iconSvg(180))).png().toFile("src/app/apple-icon.png"),
  sharp(Buffer.from(ogSvg(OG.es))).png({ compressionLevel: 9 }).toFile("public/og-image.png"),
  sharp(Buffer.from(ogSvg(OG.en))).png({ compressionLevel: 9 }).toFile("public/og-image-en.png"),
]);
console.log("Assets de marca generados.");
