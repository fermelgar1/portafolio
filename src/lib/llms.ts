/**
 * Generador de /llms.txt y /llms-full.txt a partir de la configuración y el contenido.
 * Formato: https://llmstxt.org — markdown limpio, sin ruido HTML.
 */

import { getContent } from "@/content";
import { absoluteUrl, defaultLocale, locales, localizedUrl, siteConfig } from "@/config/site.config";

function essentials() {
  const content = getContent(defaultLocale);
  const { location, contact } = siteConfig;
  return [
    `# ${siteConfig.businessName}`,
    "",
    `> ${content.meta.tagline}`,
    "",
    "## Información Esencial",
    `- Servicios Principales: ${content.services.packages.map((p) => p.name).join(", ")}`,
    `- Ubicación Principal: ${location.city}, ${location.region}, ${location.country}`,
    `- Zona de Cobertura: ${siteConfig.areaServed.join(", ")}`,
    `- Contacto Directo: ${contact.email}${contact.whatsapp ? ` / WhatsApp +${contact.whatsapp}` : ""}`,
    `- Idiomas: ${locales.join(", ")}`,
  ];
}

function faqSection(locale = defaultLocale) {
  const content = getContent(locale);
  return [
    "",
    "## Preguntas Frecuentes Clave",
    ...content.faq.items.flatMap((faq) => ["", `### Q: ${faq.question}`, `A: ${faq.answer}`]),
  ];
}

function links() {
  const lines = ["", "## Enlaces Oficiales"];
  for (const locale of locales) lines.push(`- Sitio Web (${locale}): ${localizedUrl(locale)}`);
  if (siteConfig.caseStudyPath) lines.push(`- Caso de Estudio: ${absoluteUrl(siteConfig.caseStudyPath)}`);
  lines.push(`- Versión extendida: ${absoluteUrl("/llms-full.txt")}`);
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

    lines.push("", `### ${c.faq.title}`);
    for (const faq of c.faq.items) lines.push("", `Q: ${faq.question}`, `A: ${faq.answer}`);
  }

  lines.push(...links(), "");
  return lines.join("\n");
}
