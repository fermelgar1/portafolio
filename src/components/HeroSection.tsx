import type { SiteContent } from "@/content";
import { contactHref, type Locale } from "@/config/site.config";
import { CmsImage } from "./CmsImage";

export function HeroSection({ locale, content }: { locale: Locale; content: SiteContent }) {
  const { hero } = content;
  return (
    <section aria-labelledby="hero-title" className="border-b border-line bg-surface-raised">
      <div className="mx-auto max-w-4xl px-5 pb-20 pt-20 text-center sm:pb-28 sm:pt-28">
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-medium text-ink-muted sm:text-sm">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
          {hero.badge}
        </p>
        <h1
          id="hero-title"
          className="mt-8 font-display text-display font-bold tracking-tight text-balance"
        >
          {hero.title}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lead text-pretty text-ink-muted">{hero.subtitle}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={contactHref(locale)}
            rel="noopener"
            target="_blank"
            className="w-full rounded-lg bg-brand px-6 py-3.5 font-semibold text-brand-ink lift transition-colors hover:bg-brand-700 sm:w-auto"
          >
            {hero.primaryCta}
          </a>
          <a
            href="#caso-de-estudio"
            className="w-full rounded-lg border border-line px-6 py-3.5 font-semibold transition-colors hover:border-ink hover:bg-surface sm:w-auto"
          >
            {hero.secondaryCta}
          </a>
        </div>
        {hero.image && (
          <CmsImage
            image={hero.image}
            sizes="(min-width: 896px) 856px, calc(100vw - 2.5rem)"
            priority
            className="mx-auto mt-14 h-auto w-full rounded-2xl border border-line"
          />
        )}
      </div>
    </section>
  );
}
