import type { MetadataRoute } from "next";
import { locales, routeAlternates, routeUrl, siteConfig, type RouteId } from "@/config/site.config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return (Object.keys(siteConfig.routes) as RouteId[]).flatMap((id) => {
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
}
