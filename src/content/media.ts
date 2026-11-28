/**
 * Manifiesto de imágenes del CMS generado por `scripts/media.mjs` (`npm run media`).
 * Solo se lee en build/servidor: nunca se envía la URL del CMS al HTML.
 *
 * Solo importa paquetes (sin alias `@/`) para que `src/content/blog.ts` lo use desde Node.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export interface MediaEntry {
  width: number;
  height: number;
  /** Variante WebP más grande (fallback de `<img src>`). */
  src: string;
  srcset: { avif: string; webp: string };
  /** JPEG para og:image (compatible con todas las redes). */
  og: { src: string; width: number; height: number };
}

let manifest: Record<string, MediaEntry> | undefined;

export function getMedia(url: string): MediaEntry {
  manifest ??= (() => {
    const file = join(process.cwd(), ".cache", "media-manifest.json");
    return existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
  })();
  const entry = manifest![url];
  if (!entry) throw new Error(`Imagen sin procesar: ${url}. Corre \`npm run media\`.`);
  return entry;
}
