/**
 * Tokens de diseño. Se inyectan como variables CSS en <html> y Tailwind los
 * consume vía `@theme inline` en globals.css (bg-surface, text-ink, etc.).
 *
 * Para el Sitio B basta con cambiar estos valores (p.ej. verde/azul médico).
 */

export const themeConfig = {
  colors: {
    /** Fondo general */
    surface: "#0b1020",
    /** Fondo de tarjetas / secciones alternas */
    surfaceRaised: "#121a30",
    /** Bordes sutiles */
    line: "#243050",
    /** Texto principal */
    ink: "#eef2fb",
    /** Texto secundario (contraste AA sobre surface) */
    inkMuted: "#a9b4cc",
    /** Color de marca para CTAs y acentos (blanco encima ≥ 4.5:1) */
    brand: "#2563eb",
    /** Texto sobre `brand` */
    brandInk: "#ffffff",
    /** Acento secundario (badges, resaltados) */
    accent: "#22d3ee",
    /** Estados "malos" en la matriz comparativa */
    negative: "#f87171",
    /** Estados "buenos" en la matriz comparativa */
    positive: "#34d399",
  },
  radius: "0.875rem",
  /** Color de la barra del navegador móvil */
  themeColor: "#0b1020",
} as const;

const toKebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);

/** Declaraciones CSS `--theme-*` listas para inyectar en :root. */
export function themeCssVariables() {
  const vars = Object.entries(themeConfig.colors).map(
    ([key, value]) => `--theme-${toKebab(key)}:${value}`,
  );
  vars.push(`--theme-radius:${themeConfig.radius}`);
  return `:root{${vars.join(";")}}`;
}
