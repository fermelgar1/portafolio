import type { CmsImageField } from "@/content/image";
import { getMedia } from "@/lib/media";

/**
 * Imagen del CMS optimizada en build: `<picture>` con AVIF/WebP en varios anchos,
 * `width`/`height` reales (sin CLS) y `loading="lazy"` salvo `priority` (LCP).
 */
export function CmsImage({
  image,
  sizes,
  priority = false,
  className,
}: {
  image: CmsImageField;
  /** Ancho mostrado, p. ej. "(min-width: 768px) 768px, 100vw". */
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const media = getMedia(image.src);
  return (
    <picture>
      <source type="image/avif" srcSet={media.srcset.avif} sizes={sizes} />
      <source type="image/webp" srcSet={media.srcset.webp} sizes={sizes} />
      <img
        src={media.src}
        alt={image.alt}
        width={media.width}
        height={media.height}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding={priority ? "sync" : "async"}
        className={className}
      />
    </picture>
  );
}
