/**
 * Tokens de diseño. Se inyectan como variables CSS en <html> y Tailwind los
 * consume vía `@theme inline` en globals.css (bg-surface, text-ink, bg-brand-100…).
 *
 * Para el Sitio B basta con cambiar estos valores (p.ej. verde/azul médico).
 * Paleta generada en OKLCH (tono 38, terracota); contrastes verificados (WCAG AA):
 * blanco/brand 5.19 · accent/surfaceRaised 6.40 · inkMuted/surfaceRaised 6.07 ·
 * positive/surfaceRaised 5.03 · negative/surfaceRaised 5.76.
 */

/** Escala de marca 50–950: oklch(L C 38). */
const brandScale = {
  50: "#fff4f0",
  100: "#ffe4db",
  200: "#ffcbbb",
  300: "#faaa92",
  400: "#e98667",
  500: "#d66643",
  600: "#b84a27",
  700: "#953a1c",
  800: "#702e19",
  900: "#522314",
  950: "#30130a",
} as const;

export const themeConfig = {
  colors: {
    /** Fondo general (blanco hueso cálido) */
    surface: "#fdfaf4",
    /** Fondo de tarjetas / secciones alternas */
    surfaceRaised: "#f6f0e8",
    /** Bordes sutiles */
    line: "#e0d8cc",
    /** Texto principal */
    ink: "#231b16",
    /** Texto secundario (AA sobre surface y surfaceRaised) */
    inkMuted: "#645850",
    /** Color de marca, solo CTAs (blanco encima ≥ 4.5:1) */
    brand: brandScale[600],
    /** Texto sobre `brand` */
    brandInk: "#ffffff",
    /** Acento como texto/ícono (AA sobre fondos claros) */
    accent: brandScale[700],
    /** Estados "malos" en la matriz comparativa */
    negative: "#b02b27",
    /** Estados "buenos" en la matriz comparativa */
    positive: "#1e7546",
  },
  brandScale,
  /**
   * Escala tipográfica fluida (base 1rem, razón ~1.25 en móvil → ~1.333 en escritorio).
   * Se expone como `text-display` (h1), `text-heading` (h2) y `text-lead`.
   */
  typeScale: {
    display: { size: "clamp(2.5rem, 1.75rem + 3.75vw, 4.5rem)", lineHeight: "1.05" },
    heading: { size: "clamp(1.95rem, 1.6rem + 1.6vw, 2.75rem)", lineHeight: "1.15" },
    lead: { size: "clamp(1.125rem, 1.05rem + 0.35vw, 1.3rem)", lineHeight: "1.6" },
  },
  radius: "0.875rem",
  /** Color de la barra del navegador móvil */
  themeColor: "#fdfaf4",
} as const;

const toKebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);

/** Declaraciones CSS `--theme-*` listas para inyectar en :root. */
export function themeCssVariables() {
  const vars = Object.entries(themeConfig.colors).map(
    ([key, value]) => `--theme-${toKebab(key)}:${value}`,
  );
  for (const [step, value] of Object.entries(themeConfig.brandScale)) {
    vars.push(`--theme-brand-${step}:${value}`);
  }
  for (const [name, { size, lineHeight }] of Object.entries(themeConfig.typeScale)) {
    vars.push(`--theme-text-${name}:${size}`, `--theme-text-${name}-lh:${lineHeight}`);
  }
  vars.push(`--theme-radius:${themeConfig.radius}`);
  return `:root{${vars.join(";")}}`;
}
