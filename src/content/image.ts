/**
 * Campo de imagen del CMS: `{ src, alt }`.
 * `src` es la URL absoluta que guarda el CMS (`https://cms.<dominio>/media/<sitio>/<sha256>.<ext>`);
 * el editor muestra el widget de subida en los campos con `widget: "image"`.
 * En build, `scripts/media.mjs` descarga y optimiza cada URL; `<CmsImage>` nunca enlaza el CMS.
 *
 * Solo importa paquetes (sin alias `@/`) para que los scripts de Node lo carguen.
 */
import { z } from "zod";

export const image = (title: string, description?: string) =>
  z
    .object({
      src: z.url({ protocol: /^https?$/ }).meta({ title: "Imagen", widget: "image" }),
      alt: z
        .string()
        .trim()
        .min(1)
        .meta({ title: "Texto alternativo", description: "Describe la imagen (accesibilidad y SEO).", widget: "input" }),
    })
    .strict()
    .meta({ title, ...(description && { description }) });

export type CmsImageField = z.infer<ReturnType<typeof image>>;
