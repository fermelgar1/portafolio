import { logoConfig, tilePath, dotPath } from "@/config/logo.config";
import { siteConfig } from "@/config/site.config";

type Variant = "full" | "mark" | "mono";

/**
 * Logo como SVG inline (sin request extra). Server Component.
 * - `mark`: isotipo a color (colores de theme.config vía variables CSS).
 * - `mono`: un solo color (`currentColor`), letras y punto calados con evenodd.
 * - `full`: isotipo + nombre como texto real (tipografía display, accesible e indexable).
 * El SVG es decorativo: el nombre accesible lo da el texto o el `aria-label` del enlace.
 */
export function Logo({ variant = "full", className = "" }: { variant?: Variant; className?: string }) {
  const { viewBox, tile, letters, dot } = logoConfig;
  const mark =
    variant === "mono" ? (
      <svg viewBox={viewBox} aria-hidden="true" focusable="false" className="size-[1.75em] shrink-0">
        <path fill="currentColor" fillRule="evenodd" d={tilePath + letters + dotPath} />
      </svg>
    ) : (
      <svg viewBox={viewBox} aria-hidden="true" focusable="false" className="size-[1.75em] shrink-0 text-brand">
        <rect width={tile.size} height={tile.size} rx={tile.radius} fill="currentColor" />
        <path fill="var(--theme-brand-ink)" d={letters} />
        <circle cx={dot.cx} cy={dot.cy} r={dot.r} fill="var(--theme-brand-200)" />
      </svg>
    );

  if (variant !== "full") return <span className={`inline-flex ${className}`}>{mark}</span>;
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {mark}
      <span className="font-display text-[1.125em] font-bold leading-none tracking-tight">{siteConfig.name}</span>
    </span>
  );
}
