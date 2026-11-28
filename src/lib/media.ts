import { absoluteUrl } from "@/config/site.config";
import type { CmsImageField } from "@/content/image";
import { getMedia } from "@/content/media";

export { getMedia, type MediaEntry } from "@/content/media";

/** og:image absoluta (JPEG servido por el propio sitio) a partir de un campo de imagen. */
export function cmsOgImage(image: CmsImageField) {
  const { og } = getMedia(image.src);
  return { url: absoluteUrl(og.src), width: og.width, height: og.height, alt: image.alt };
}
