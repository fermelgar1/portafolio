import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CmsImage } from "@/components/CmsImage";
import { cmsOgImage } from "@/lib/media";
import { getContent, hasLocale } from "@/content";
import {
  absoluteUrl,
  contactHref,
  localeTags,
  routeAlternates,
  routeBySlug,
  routeUrl,
  siteConfig,
} from "@/config/site.config";
import { buildAboutGraph } from "@/config/schema.config";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { ProjectsList } from "@/components/ProjectsList";
import { Section } from "@/components/Section";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

/**
 * Páginas con slug localizado (`/es/sobre-mi/` ↔ `/en/about/`), definidas en `siteConfig.routes`.
 * Solo se genera el slug de cada idioma; cualquier otro da 404.
 */
export const dynamicParams = false;
export function generateStaticParams({ params }: { params: { lang: string } }) {
  return hasLocale(params.lang) ? [{ slug: siteConfig.routes.about.path[params.lang] }] : [];
}

function resolve(lang: string, slug: string) {
  if (!hasLocale(lang) || routeBySlug(lang, slug) !== "about") return null;
  return { lang, content: getContent(lang) };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const page = resolve(lang, slug);
  if (!page) return {};
  const { about } = page.content;
  const url = routeUrl("about", page.lang);
  const image = about.photo
    ? cmsOgImage(about.photo)
    : { url: absoluteUrl(siteConfig.person.photo || siteConfig.ogImage[page.lang]), alt: siteConfig.person.name };
  return {
    title: about.metaTitle,
    description: about.metaDescription,
    alternates: { canonical: url, languages: routeAlternates("about") },
    openGraph: {
      type: "profile",
      title: about.metaTitle,
      description: about.metaDescription,
      url,
      siteName: siteConfig.businessName,
      locale: localeTags[page.lang].og,
      images: [image],
    },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

export default async function AboutPage({ params }: PageProps<"/[lang]/[slug]">) {
  const { lang, slug } = await params;
  const page = resolve(lang, slug);
  if (!page) notFound();
  const { content } = page;
  const t = content.about;
  const { person } = siteConfig;
  const social = Object.entries(siteConfig.social).filter(([, url]) => url);

  return (
    <>
      <JsonLd data={buildAboutGraph(page.lang, content)} />
      <SiteHeader locale={page.lang} content={content} current="about" />
      <main id="contenido" className="flex-1">
        <section aria-labelledby="about-title" className="border-b border-line bg-surface-raised">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 px-5 py-20 text-center sm:py-24">
            {t.photo ? (
              <CmsImage
                image={t.photo}
                sizes="(min-width: 640px) 192px, 160px"
                priority
                className="size-40 rounded-full border border-line object-cover sm:size-48"
              />
            ) : person.photo && (
              // eslint-disable-next-line @next/next/no-img-element -- export estático sin optimizador de imágenes
              <img
                src={person.photo}
                alt={person.name}
                width={192}
                height={192}
                fetchPriority="high"
                className="size-40 rounded-full border border-line object-cover sm:size-48"
              />
            )}
            <div>
              <p className="text-sm font-medium text-ink-muted">{t.eyebrow}</p>
              <h1 id="about-title" className="mt-3 font-display text-display font-bold tracking-tight text-balance">
                {person.name}
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lead text-pretty text-ink-muted">{t.lead}</p>
            </div>
          </div>
        </section>

        <Section id="bio" title={t.bioTitle}>
          <div className="mx-auto max-w-3xl space-y-4 text-lead text-pretty">
            {t.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Section>

        <Section id="fuera-de-pantalla" title={t.hobbiesTitle} className="bg-surface-raised">
          <div className="mx-auto max-w-3xl space-y-4 text-lead text-pretty">
            {t.hobbies.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Section>

        <Section id="trayectoria" title={t.experienceTitle}>
          <ol className="mx-auto max-w-3xl space-y-6">
            {t.experience.map((item) => (
              <li key={item.period + item.role} className="rounded-card border border-line bg-surface-raised p-6">
                <p className="font-mono text-xs text-ink-muted">{item.period}</p>
                <h3 className="mt-1 text-lg font-bold">
                  {item.role} · {item.org}
                </h3>
                <p className="mt-2 text-ink-muted">{item.body}</p>
              </li>
            ))}
          </ol>
        </Section>

        <ProjectsList about={t} className="bg-surface-raised" />

        <Section id="ayuda" title={t.capabilitiesTitle}>
          <ul className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-2">
            {t.capabilities.map((c) => (
              <li key={c} className="flex gap-3 rounded-card border border-line bg-surface-raised p-4">
                <Icon name="check" className="mt-0.5 size-5 shrink-0 text-accent" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="ubicacion" title={t.locationTitle} intro={t.location} className="bg-surface-raised">
          <div className="text-center">
            <h3 className="text-lg font-bold">{t.elsewhereTitle}</h3>
            <ul className="mt-4 flex flex-wrap justify-center gap-4">
              {social.map(([network, url]) => (
                <li key={network}>
                  <a href={url} rel="me noopener" target="_blank" className="capitalize underline hover:text-ink">
                    {network}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={contactHref(page.lang)}
              rel="noopener"
              target="_blank"
              className="mt-10 inline-block rounded-lg bg-brand px-6 py-3.5 font-semibold text-brand-ink lift transition-colors hover:bg-brand-700"
            >
              {t.cta}
            </a>
          </div>
        </Section>
      </main>
      <SiteFooter content={content} locale={page.lang} />
    </>
  );
}
