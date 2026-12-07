/**
 * Generador de /llms.txt y /llms-full.txt a partir de la configuración y el contenido.
 * Formato: https://llmstxt.org — markdown limpio, sin ruido HTML.
 */

import { getContent } from "@/content";
import { demoteHeadings, getPosts, replaceImageUrls } from "@/content/blog";
import { getMedia } from "@/lib/media";
import { absoluteUrl, defaultLocale, locales, postUrl, routeUrl, siteConfig } from "@/config/site.config";

function essentials() {
  const content = getContent(defaultLocale);
  const { location, contact } = siteConfig;
  return [
    `# ${siteConfig.businessName}`,
    "",
    `> ${content.meta.tagline}`,
    "",
    // llmstxt.org: antes del primer H2 solo texto libre (sin encabezados); los H2 son listas de enlaces.
    "**Información Esencial**",
    "",
    `- Servicios Principales: ${content.services.packages.map((p) => p.name).join(", ")}`,
    `- Ubicación Principal: ${location.city}, ${location.region}, ${location.country}`,
    `- Zona de Cobertura: ${siteConfig.areaServed.join(", ")}`,
    `- Contacto Directo: ${contact.email}${contact.whatsapp ? ` / WhatsApp +${contact.whatsapp}` : ""}`,
    `- Idiomas: ${locales.join(", ")}`,
    "",
    `**Sobre ${siteConfig.person.name}**`,
    "",
    content.about.lead,
  ];
}

function faqSection(locale = defaultLocale) {
  const content = getContent(locale);
  return [
    "",
    "**Preguntas Frecuentes Clave**",
    ...content.faq.items.flatMap((faq) => ["", `Q: ${faq.question}`, `A: ${faq.answer}`]),
  ];
}

function links() {
  const lines = ["", "## Enlaces Oficiales"];
  for (const locale of locales) {
    const c = getContent(locale);
    lines.push(`- [Sitio Web (${locale})](${routeUrl("home", locale)}): página principal en ${locale}`);
    lines.push(`- [${c.nav.about} (${locale})](${routeUrl("about", locale)}): ${c.about.metaTitle}`);
    lines.push(`- [${c.nav.blog} (${locale})](${routeUrl("blog", locale)}): ${c.blog.metaDescription}`);
  }
  if (siteConfig.caseStudyPath) lines.push(`- [Caso de Estudio](${absoluteUrl(siteConfig.caseStudyPath)}): proyecto documentado`);
  lines.push(`- [Versión extendida](${absoluteUrl("/llms-full.txt")}): servicios, autoridad y FAQ completos en todos los idiomas`);
  return lines;
}

export function buildLlmsTxt() {
  return [...essentials(), ...faqSection(), ...links(), ""].join("\n");
}

export function buildLlmsFullTxt() {
  const lines = [...essentials()];

  for (const locale of locales) {
    const c = getContent(locale);
    lines.push("", `---`, "", `## [${locale}] ${c.meta.title}`, "", c.meta.description);

    lines.push("", `### ${c.services.title}`);
    for (const pkg of c.services.packages) {
      lines.push("", `#### ${pkg.name} — ${pkg.price} (${pkg.billing})`, pkg.description);
      lines.push(...pkg.deliverables.map((d) => `- ${d}`));
    }

    lines.push("", `### ${c.authority.title}`, c.authority.intro);
    lines.push(...c.authority.highlights.map((h) => `- ${h.title}: ${h.body}`));

    lines.push("", `### ${c.about.experienceTitle}`);
    lines.push(...c.about.experience.map((e) => `- ${e.period}: ${e.role}, ${e.org}. ${e.body}`));
    lines.push("", `### ${c.about.projectsTitle}`);
    lines.push(
      ...c.about.projects.map(
        (p) => `- ${p.title}${p.status ? ` (${p.status})` : ""}: ${p.summary} Stack: ${p.tags.join(", ")}.${p.repoUrl ? ` ${p.repoUrl}` : ""}`,
      ),
    );
    lines.push("", `### ${c.about.capabilitiesTitle}`, ...c.about.capabilities.map((x) => `- ${x}`));
    lines.push("", `### ${c.about.hobbiesTitle}`, ...c.about.hobbies);

    lines.push("", `### ${c.faq.title}`);
    for (const faq of c.faq.items) lines.push("", `Q: ${faq.question}`, `A: ${faq.answer}`);

    const posts = getPosts(locale);
    if (posts.length) {
      lines.push("", `### ${c.blog.title}`);
      for (const post of posts) {
        lines.push("", `#### [${post.title}](${postUrl(locale, post.slug)})`, "", `> ${post.description}`, "");
        lines.push(`${c.blog.published}: ${post.date}${post.updated ? ` · ${c.blog.updated}: ${post.updated}` : ""}`);
        // Imágenes con la URL del propio sitio (WebP optimizado), no la del CMS.
        const body = replaceImageUrls(post.body, (url) => absoluteUrl(getMedia(url).src));
        lines.push("", demoteHeadings(body, 3));
      }
    }
  }

  lines.push(...links(), "");
  return lines.join("\n");
}
