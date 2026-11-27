import Link from "next/link";
import type { SiteContent } from "@/content";
import { Logo } from "./Logo";
import { localeTags, locales, routePath as pathOf, type Locale, type RouteId } from "@/config/site.config";

interface SiteHeaderProps {
  locale: Locale;
  content: SiteContent;
  /** Página actual: las anclas apuntan a la home si no es "home" y el cambio de idioma va a la misma página. */
  current?: RouteId;
  /** Destino del cambio de idioma si no es `current` en el otro idioma (p. ej. la traducción de una entrada). */
  switchHref?: string;
}

export function SiteHeader({ locale, content, current = "home", switchHref }: SiteHeaderProps) {
  const other = locales.find((l) => l !== locale) ?? locale;
  const home = current === "home" ? "" : pathOf("home", locale);
  const links = [
    { href: `${home}#servicios`, label: content.nav.services },
    { href: `${home}#metodo`, label: content.nav.method },
    { href: `${home}#faq`, label: content.nav.faq },
    { href: pathOf("about", locale), label: content.nav.about, active: current === "about" },
    { href: pathOf("blog", locale), label: content.nav.blog, active: current === "blog" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-surface/85 backdrop-blur">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-brand focus:px-3 focus:py-2 focus:text-brand-ink"
      >
        {content.nav.skipToContent}
      </a>
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href={`/${locale}/`} className="text-lg">
          <Logo variant="full" />
        </Link>
        <ul className="hidden items-center gap-6 text-sm text-ink-muted md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={link.active ? "page" : undefined}
                className="transition-colors hover:text-ink aria-[current=page]:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <Link
            href={switchHref ?? pathOf(current, other)}
            hrefLang={localeTags[other].hreflang}
            lang={other}
            aria-label={`${content.nav.switchLanguage}: ${localeTags[other].label}`}
            className="rounded-md border border-line px-2.5 py-1.5 text-xs font-semibold uppercase text-ink-muted transition-colors hover:text-ink"
          >
            {other}
          </Link>
          <a
            href={`${home}#contacto`}
            className="rounded-md bg-brand px-3.5 py-2 text-sm font-semibold text-brand-ink transition-colors hover:bg-brand-700"
          >
            {content.nav.contact}
          </a>
        </div>
      </nav>
    </header>
  );
}
