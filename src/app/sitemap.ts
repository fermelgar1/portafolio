import type { MetadataRoute } from "next";
import { locales, postAlternates, postUrl, routeAlternates, routeUrl, siteConfig, type RouteId } from "@/config/site.config";
import { getPosts, postLocales } from "@/content/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pages = (Object.keys(siteConfig.routes) as RouteId[]).flatMap((id) => {
    const route = siteConfig.routes[id];
    const languages = routeAlternates(id);
    return locales.map((locale) => ({
      url: routeUrl(id, locale),
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: { languages },
    }));
  });

  // Entradas del blog: lastModified real (updated ?? date) y hreflang solo entre traducciones existentes.
  const posts = locales.flatMap((locale) =>
    getPosts(locale).map((post) => ({
      url: postUrl(locale, post.slug),
      lastModified: new Date(post.updated ?? post.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
      alternates: { languages: postAlternates(post.slug, postLocales(locales, post.slug)) },
    })),
  );

  return [...pages, ...posts];
}
