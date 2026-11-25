import type { MetadataRoute } from "next";
import { defaultLocale, localeTags, locales, localizedUrl, siteConfig } from "@/config/site.config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return siteConfig.routes.flatMap((route) => {
    const languages = Object.fromEntries([
      ...locales.map((l) => [localeTags[l].hreflang, localizedUrl(l, route.path)]),
      ["x-default", localizedUrl(defaultLocale, route.path)],
    ]);

    return locales.map((locale) => ({
      url: localizedUrl(locale, route.path),
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: { languages },
    }));
  });
}
