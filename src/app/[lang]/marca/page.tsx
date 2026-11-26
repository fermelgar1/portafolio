import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent, hasLocale } from "@/content";
import { localizedUrl } from "@/config/site.config";
import { themeConfig } from "@/config/theme.config";
import { logoConfig } from "@/config/logo.config";
import { Logo } from "@/components/Logo";
import { Icon, type IconName } from "@/components/Icon";
import { Section } from "@/components/Section";
import { SiteFooter } from "@/components/SiteFooter";

/** Manual de marca: página de consulta interna, fuera del sitemap y sin indexar. */
export async function generateMetadata({ params }: PageProps<"/[lang]/marca">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { brandManual } = getContent(lang);
  return {
    title: brandManual.metaTitle,
    description: brandManual.metaDescription,
    alternates: { canonical: localizedUrl(lang, "/marca") },
    robots: { index: false, follow: true },
  };
}

const downloads = [
  "logo.svg",
  "logo-mono.svg",
  "avatar.png",
  "banner-linkedin.png",
  "banner-upwork.png",
  "email-signature.png",
];
const sampleIcons: IconName[] = ["check", "mail", "message-circle", "arrow-right"];

export default async function BrandPage({ params }: PageProps<"/[lang]/marca">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const content = getContent(lang);
  const t = content.brandManual;
  // Muestra: isotipo de 6rem con su área de respeto (clearSpace/size del lado).
  const clear = `${(6 * logoConfig.clearSpace) / logoConfig.tile.size}rem`;

  return (
    <>
      <header className="border-b border-line/70">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link href={`/${lang}/`} className="text-lg">
            <Logo variant="full" />
          </Link>
          <Link href={`/${lang}/`} className="text-sm text-ink-muted hover:text-ink">
            {t.backHome}
          </Link>
        </div>
      </header>
      <main id="contenido" className="flex-1">
        <div className="mx-auto max-w-3xl px-5 pt-16 text-center">
          <h1 className="font-display text-display font-bold tracking-tight">{t.title}</h1>
          <p className="mt-4 text-lead text-ink-muted">{t.intro}</p>
        </div>

        <Section id="logo" title={t.logo.title} intro={t.logo.intro}>
          <ul className="grid gap-6 sm:grid-cols-3">
            {(
              [
                ["full", t.logo.full, "bg-surface-raised text-ink"],
                ["mark", t.logo.mark, "bg-surface-raised"],
                ["mono", t.logo.mono, "bg-brand text-brand-ink"],
              ] as const
            ).map(([variant, label, bg]) => (
              <li key={variant} className="rounded-card border border-line">
                <div className={`flex h-36 items-center justify-center rounded-t-card text-3xl ${bg}`}>
                  <Logo variant={variant} />
                </div>
                <p className="p-4 text-sm text-ink-muted">{label}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="area" title={t.clearSpace.title} intro={t.clearSpace.text} className="bg-surface-raised">
          <div className="flex flex-col items-center gap-6">
            <div className="border border-dashed border-brand-400" style={{ padding: clear }}>
              <span className="block text-[calc(6rem/1.75)] leading-none">
                <Logo variant="mark" />
              </span>
            </div>
            <p className="text-sm text-ink-muted">{t.clearSpace.minSize}</p>
          </div>
        </Section>

        <Section id="uso" title={t.usage.title}>
          <div className="grid gap-6 sm:grid-cols-2">
            {(
              [
                [t.usage.dosTitle, t.usage.dos, "border-positive", "text-positive"],
                [t.usage.dontsTitle, t.usage.donts, "border-negative", "text-negative"],
              ] as const
            ).map(([title, items, border, color]) => (
              <div key={title} className={`rounded-card border-t-4 bg-surface-raised p-6 ${border}`}>
                <h3 className={`text-lg font-bold ${color}`}>{title}</h3>
                <ul className="mt-4 space-y-2 text-sm">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="colores" title={t.colors.title} intro={t.colors.intro} className="bg-surface-raised">
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {Object.entries(themeConfig.colors).map(([name, hex]) => (
              <li key={name} className="overflow-hidden rounded-card border border-line bg-surface">
                <div className="h-16" style={{ background: hex }} />
                <p className="px-3 pt-2 text-sm font-semibold">{name}</p>
                <p className="px-3 pb-3 font-mono text-xs text-ink-muted">{hex}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="tipografia" title={t.type.title}>
          <div className="mx-auto max-w-3xl space-y-6">
            <div>
              <p className="font-display text-heading font-bold">{t.type.sample}</p>
              <p className="mt-2 text-sm text-ink-muted">{t.type.display}</p>
            </div>
            <div>
              <p className="text-lead">{t.type.sample}</p>
              <p className="mt-2 text-sm text-ink-muted">{t.type.body}</p>
            </div>
          </div>
        </Section>

        <Section id="iconos" title={t.icons.title} intro={t.icons.text} className="bg-surface-raised">
          <ul className="flex justify-center gap-8 text-accent">
            {sampleIcons.map((name) => (
              <li key={name} className="flex flex-col items-center gap-2">
                <Icon name={name} className="size-8" />
                <span className="font-mono text-xs text-ink-muted">{name}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="archivos" title={t.downloads.title} intro={t.downloads.intro}>
          <ul className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-2">
            {downloads.map((file) => (
              <li key={file}>
                <a
                  href={`/brand/${file}`}
                  download
                  className="flex items-center justify-between rounded-card border border-line px-4 py-3 font-mono text-sm hover:border-ink"
                >
                  {file}
                  <Icon name="arrow-right" className="size-4 rotate-90" />
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>
      <SiteFooter content={content} locale={lang} />
    </>
  );
}
