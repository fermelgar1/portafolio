/**
 * Geometría del logo (fuente única para `<Logo />` y `scripts/brand-assets.mjs`).
 *
 * Isotipo "FM" dibujado como trazos (no texto) para que se vea igual en el
 * navegador, en `sharp` y a 16 px. Rejilla de 64 × 64; trazos de 7 u (≈ 1.75 px
 * a 16 px). El punto acento es el "aquí estás" de la promesa "donde te buscan".
 *
 * Para el Sitio B: cambiar `letters` (iniciales) y, si se quiere, `dot`.
 */
export const logoConfig = {
  viewBox: "0 0 64 64",
  /** Cuadrado redondeado de fondo. */
  tile: { size: 64, radius: 14 },
  /** Iniciales en trazos sólidos (un solo path, regla nonzero). */
  letters:
    "M10 15h20v7H17v4h11v7H17v10h-7z" + // F
    "M32 43V15h7.5L44 27l4.5-12H56v28h-7V29l-3 8h-4l-3-8v14z", // M
  /** Punto acento (círculo). */
  dot: { cx: 50.5, cy: 51.5, r: 4 },
  /** Área de respeto alrededor del isotipo, en unidades de la rejilla (¼ del lado). */
  clearSpace: 16,
} as const;

const { tile, dot } = logoConfig;
const r = tile.radius;
const s = tile.size;

/** Path del cuadrado redondeado (para recortes con evenodd en la versión mono). */
export const tilePath = `M${r} 0h${s - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${s - 2 * r}a${r} ${r} 0 0 1-${r} ${r}h-${s - 2 * r}a${r} ${r} 0 0 1-${r}-${r}v-${s - 2 * r}a${r} ${r} 0 0 1 ${r}-${r}z`;

/** Path del punto acento (dos arcos), para combinarlo en un solo path. */
export const dotPath = `M${dot.cx - dot.r} ${dot.cy}a${dot.r} ${dot.r} 0 1 0 ${2 * dot.r} 0a${dot.r} ${dot.r} 0 1 0-${2 * dot.r} 0z`;
