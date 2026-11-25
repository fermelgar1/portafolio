import type { SiteContent } from "@/content";
import { siteConfig } from "@/config/site.config";

export function SiteFooter({ content }: { content: SiteContent }) {
  const social = Object.entries(siteConfig.social).filter(([, url]) => url);
  return (
    <footer className="border-t border-line py-10 text-sm text-ink-muted">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {siteConfig.businessName}. {content.footer.rights}
        </p>
        {social.length > 0 && (
          <ul className="flex gap-4">
            {social.map(([network, url]) => (
              <li key={network}>
                <a href={url} rel="me noopener" target="_blank" className="capitalize hover:text-ink">
                  {network}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
      <p className="mx-auto mt-4 max-w-6xl px-5 text-xs">{content.footer.builtWith}</p>
    </footer>
  );
}
