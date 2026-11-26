import type { SiteContent } from "@/content";
import { routePath, siteConfig, type Locale } from "@/config/site.config";
import { Logo } from "./Logo";

export function SiteFooter({ content, locale }: { content: SiteContent; locale: Locale }) {
  const social = Object.entries(siteConfig.social).filter(([, url]) => url);
  return (
    <footer className="border-t border-line py-10 text-sm text-ink-muted">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-3">
          <Logo variant="mono" className="text-base text-ink" />
          <span>
            © {new Date().getFullYear()} {siteConfig.businessName}. {content.footer.rights}
          </span>
        </p>
        <ul className="flex flex-wrap gap-4">
          <li>
            <a href={routePath("about", locale)} className="hover:text-ink">
              {content.nav.about}
            </a>
          </li>
          {social.map(([network, url]) => (
            <li key={network}>
              <a href={url} rel="me noopener" target="_blank" className="capitalize hover:text-ink">
                {network}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
