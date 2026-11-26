import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { getContent, hasLocale } from "@/content";
import { absoluteUrl, defaultLocale, localeTags, locales, localizedUrl, siteConfig } from "@/config/site.config";
import { themeConfig, themeCssVariables } from "@/config/theme.config";

const sans = Geist({ variable: "--font-sans-family", subsets: ["latin"], display: "swap" });
// Fuente display solo para h1/h2: un único peso (700) para no cargar de más.
const display = Bricolage_Grotesque({
  variable: "--font-display-family",
  subsets: ["latin"],
  weight: "700",
  display: "swap",
});

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: themeConfig.themeColor };

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getContent(lang);
  const ogImage = absoluteUrl(siteConfig.ogImage[lang]);
  return {
    metadataBase: new URL(siteConfig.url),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: localizedUrl(lang),
      languages: {
        ...Object.fromEntries(locales.map((l) => [localeTags[l].hreflang, localizedUrl(l)])),
        "x-default": localizedUrl(defaultLocale),
      },
    },
    openGraph: {
      type: "website",
      title: meta.title,
      description: meta.description,
      url: localizedUrl(lang),
      siteName: siteConfig.businessName,
      locale: localeTags[lang].og,
      images: [{ url: ogImage, width: 1200, height: 630, alt: siteConfig.businessName }],
    },
    twitter: { card: "summary_large_image", images: [ogImage] },
  };
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={localeTags[lang].hreflang} className={`${sans.variable} ${display.variable} h-full antialiased`}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCssVariables() }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
