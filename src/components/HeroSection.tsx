import type { SiteContent } from "@/content";
import { whatsappHref, type Locale } from "@/config/site.config";

export function HeroSection({ locale, content }: { locale: Locale; content: SiteContent }) {
  const { hero } = content;
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 mx-auto h-[28rem] max-w-4xl rounded-full bg-brand/25 blur-3xl"
      />
      <div className="relative mx-auto max-w-4xl px-5 pb-20 pt-20 text-center sm:pb-28 sm:pt-28">
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-raised px-4 py-1.5 text-xs font-medium text-ink-muted sm:text-sm">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
          {hero.badge}
        </p>
        <h1
          id="hero-title"
          className="mt-8 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl"
        >
          {hero.title}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-pretty text-ink-muted sm:text-xl">{hero.subtitle}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={whatsappHref(locale)}
            rel="noopener"
            target="_blank"
            className="w-full rounded-lg bg-brand px-6 py-3.5 font-semibold text-brand-ink shadow-lg shadow-brand/25 transition-opacity hover:opacity-90 sm:w-auto"
          >
            {hero.primaryCta}
          </a>
          <a
            href="#caso-de-estudio"
            className="w-full rounded-lg border border-line px-6 py-3.5 font-semibold transition-colors hover:bg-surface-raised sm:w-auto"
          >
            {hero.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}
