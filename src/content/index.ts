import { locales, type Locale } from "@/config/site.config";
import en from "./en";
import es from "./es";
import type { SiteContent } from "./types";

const content: Record<Locale, SiteContent> = { es, en };

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getContent(locale: Locale): SiteContent {
  return content[locale];
}

export type { SiteContent, Faq, ServicePackage } from "./types";
