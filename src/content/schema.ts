/**
 * Contrato del contenido (fuente de verdad). Cada idioma en `content/{locale}.json`
 * debe cumplir este esquema; se valida en build (ver `index.ts`) y el CMS lo
 * consume (vía `content/schema.json`, `npm run content:schema`) para generar formularios.
 */
import { z } from "zod";
import { image } from "./image.ts";

/** Texto obligatorio (no vacío). */
const text = (title: string, description?: string, widget: "input" | "textarea" = "input") =>
  z.string().trim().min(1).meta({ title, widget, ...(description && { description }) });

/** Texto largo: el CMS lo muestra como textarea. */
const longText = (title: string, description?: string) => text(title, description, "textarea");

const list = <T extends z.ZodType = z.ZodString>(title: string, item: T = text("Elemento") as unknown as T) =>
  z.array(item).min(1).meta({ title });

export const faqSchema = z
  .object({
    question: text("Pregunta"),
    answer: longText("Respuesta"),
  })
  .meta({ title: "Pregunta frecuente" });

export const servicePackageSchema = z
  .object({
    id: z
      .string()
      .regex(/^[a-z0-9-]+$/)
      .meta({ title: "ID", description: "Slug estable (kebab-case); ancla y @id en JSON-LD." }),
    name: text("Nombre"),
    billing: text("Cobro", '"Pago único" / "Mensual"'),
    price: text("Precio (texto visible)"),
    priceFrom: z.number().nonnegative().meta({ title: "Precio desde", description: "Mínimo numérico para Offer en JSON-LD." }),
    priceTo: z.number().nonnegative().meta({ title: "Precio hasta" }),
    currency: z.enum(["MXN", "USD"]).meta({ title: "Moneda" }),
    description: longText("Descripción"),
    deliverables: list("Entregables"),
    featured: z.boolean().optional().meta({ title: "Destacado" }),
  })
  .refine((p) => p.priceTo >= p.priceFrom, { message: "priceTo debe ser ≥ priceFrom", path: ["priceTo"] })
  .meta({ title: "Paquete" });

export const projectSchema = z
  .object({
    id: z
      .string()
      .regex(/^[a-z0-9-]+$/)
      .meta({ title: "ID", description: "Slug estable (kebab-case); ancla y @id en JSON-LD." }),
    title: text("Título"),
    summary: longText("Resumen", "1–2 líneas."),
    status: text("Estado", 'Opcional. Badge visible, p. ej. "En desarrollo" / "In Progress".').optional(),
    featured: z.boolean().optional().meta({ title: "Destacado" }),
    details: list(
      "Detalles",
      z.object({ label: text("Etiqueta"), body: longText("Texto") }).meta({ title: "Detalle" }),
    ),
    tags: list("Stack / tecnologías"),
    repoUrl: z
      .url({ protocol: /^https$/ })
      .optional()
      .meta({ title: "Repositorio", description: "Opcional. URL pública (GitHub); vacío = sin enlace." }),
  })
  .meta({ title: "Proyecto" });

export const siteContentSchema = z
  .object({
    meta: z
      .object({
        title: text("Título SEO"),
        description: longText("Meta descripción"),
        tagline: longText("Tagline", "Propuesta de valor en una oración (llms.txt)."),
        ogImage: image("Imagen para redes (og:image)", "Opcional. Ideal 1200×630; si falta se usa la imagen por defecto del sitio.").optional(),
      })
      .meta({ title: "Metadatos" }),
    nav: z
      .object({
        services: text("Servicios"),
        method: text("Método"),
        faq: text("Preguntas"),
        contact: text("Contacto"),
        about: text("Sobre mí"),
        blog: text("Blog"),
        skipToContent: text("Saltar al contenido"),
        switchLanguage: text("Cambiar idioma"),
      })
      .meta({ title: "Navegación" }),
    hero: z
      .object({
        badge: text("Antetítulo"),
        title: text("Título (h1)"),
        subtitle: longText("Subtítulo"),
        primaryCta: text("CTA principal"),
        secondaryCta: text("CTA secundario"),
        image: image("Imagen", "Opcional. Se muestra bajo los CTA (imagen principal, LCP).").optional(),
      })
      .meta({ title: "Hero" }),
    problem: z
      .object({
        title: text("Título"),
        intro: longText("Intro"),
        traditionalTitle: text("Título columna tradicional"),
        traditional: list("Puntos tradicional"),
        omnichannelTitle: text("Título columna omnicanal"),
        omnichannel: list("Puntos omnicanal"),
      })
      .meta({ title: "Problema vs solución" }),
    authority: z
      .object({
        title: text("Título"),
        intro: longText("Intro"),
        highlights: list(
          "Destacados",
          z.object({ title: text("Título"), body: longText("Texto") }).meta({ title: "Destacado" }),
        ),
        caseStudyTitle: text("Título caso de estudio"),
        caseStudyPending: longText("Caso de estudio (pendiente)"),
      })
      .meta({ title: "Autoridad y experiencia" }),
    services: z
      .object({
        title: text("Título"),
        intro: longText("Intro"),
        cta: text("CTA"),
        packages: list("Paquetes", servicePackageSchema),
      })
      .meta({ title: "Servicios" }),
    faq: z
      .object({
        title: text("Título"),
        items: list("Preguntas", faqSchema),
      })
      .meta({ title: "Preguntas frecuentes" }),
    contact: z
      .object({
        title: text("Título"),
        intro: longText("Intro"),
        nameLabel: text("Etiqueta nombre"),
        businessLabel: text("Etiqueta negocio"),
        websiteLabel: text("Etiqueta sitio web"),
        websitePlaceholder: text("Placeholder sitio web"),
        submit: text("Botón enviar (WhatsApp)"),
        submitEmail: text("Botón enviar (correo)", "Cuando no hay WhatsApp configurado."),
        emailDirect: text("Texto previo al email", "Cuando no hay WhatsApp configurado."),
        whatsappFallback: text("Fallback WhatsApp"),
        emailFallback: text("Fallback correo"),
        messageTemplate: longText("Plantilla de mensaje", "Placeholders: {name}, {business}, {website}."),
        websiteSuffix: text("Sufijo sitio web"),
      })
      .meta({ title: "Contacto" }),
    footer: z.object({ rights: text("Derechos") }).meta({ title: "Pie de página" }),
    about: z
      .object({
        metaTitle: text("Título SEO", "Con el nombre primero."),
        metaDescription: longText("Meta descripción"),
        eyebrow: text("Antetítulo", "Va sobre el h1 (el h1 es el nombre)."),
        lead: longText("Intro", "Primera persona; también Person.description y llms.txt."),
        photo: image("Foto", "Opcional. Retrato cuadrado; también og:image de la página.").optional(),
        bioTitle: text("Título bio"),
        bio: list("Bio (párrafos)", longText("Párrafo")),
        hobbiesTitle: text("Título hobbies"),
        hobbies: list("Hobbies"),
        experienceTitle: text("Título experiencia"),
        experience: list(
          "Experiencia",
          z
            .object({
              period: text("Periodo"),
              role: text("Rol"),
              org: text("Organización"),
              body: longText("Descripción"),
            })
            .meta({ title: "Puesto" }),
        ),
        projectsTitle: text("Título proyectos"),
        projectsIntro: longText("Intro proyectos"),
        projectsRepoCta: text("CTA repositorio"),
        projects: list("Proyectos (el primero se muestra arriba)", projectSchema),
        capabilitiesTitle: text("Título capacidades"),
        capabilities: list("Capacidades"),
        locationTitle: text("Título ubicación"),
        location: text("Ubicación"),
        elsewhereTitle: text("Título redes"),
        cta: text("CTA"),
      })
      .meta({ title: "Sobre mí", description: "Página /sobre-mi (/about): entidad Person." }),
    blog: z
      .object({
        metaTitle: text("Título SEO"),
        metaDescription: longText("Meta descripción"),
        eyebrow: text("Antetítulo"),
        title: text("Título"),
        intro: longText("Intro"),
        readMore: text("Leer más"),
        published: text("Publicado"),
        updated: text("Actualizado"),
        backToBlog: text("Volver al blog"),
        empty: text("Sin entradas"),
      })
      .meta({ title: "Blog", description: "Textos del índice /blog y de cada entrada (los artículos están en content/blog/)." }),
    brandManual: z
      .object({
        metaTitle: text("Título SEO"),
        metaDescription: longText("Meta descripción"),
        title: text("Título"),
        intro: longText("Intro"),
        backHome: text("Volver al inicio"),
        logo: z.object({
          title: text("Título"),
          intro: longText("Intro"),
          full: text("Logo completo"),
          mark: text("Símbolo"),
          mono: text("Monocromo"),
        }).meta({ title: "Logo" }),
        clearSpace: z.object({
          title: text("Título"),
          text: longText("Texto"),
          minSize: text("Tamaño mínimo"),
        }).meta({ title: "Área de respeto" }),
        usage: z.object({
          title: text("Título"),
          dosTitle: text("Título sí"),
          dos: list("Sí"),
          dontsTitle: text("Título no"),
          donts: list("No"),
        }).meta({ title: "Uso" }),
        colors: z.object({ title: text("Título"), intro: longText("Intro") }).meta({ title: "Colores" }),
        type: z.object({
          title: text("Título"),
          display: text("Display"),
          body: text("Cuerpo"),
          sample: text("Muestra"),
        }).meta({ title: "Tipografía" }),
        icons: z.object({ title: text("Título"), text: longText("Texto") }).meta({ title: "Iconos" }),
        downloads: z.object({ title: text("Título"), intro: longText("Intro") }).meta({ title: "Descargas" }),
      })
      .meta({ title: "Manual de marca", description: "/[lang]/marca (noindex)." }),
  })
  .strict()
  .meta({ title: "Contenido del sitio" });

export type SiteContent = z.infer<typeof siteContentSchema>;
export type Faq = z.infer<typeof faqSchema>;
export type ServicePackage = z.infer<typeof servicePackageSchema>;
export type Project = z.infer<typeof projectSchema>;
