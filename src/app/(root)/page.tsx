import type { Metadata } from "next";
import Link from "next/link";
import { defaultLocale, localizedUrl } from "@/config/site.config";

/** "/" no tiene contenido propio en export estático: redirige al idioma por defecto. */
export const metadata: Metadata = {
  alternates: { canonical: localizedUrl(defaultLocale) },
  robots: { index: false, follow: true },
};

export default function RootPage() {
  return (
    <p>
      <meta httpEquiv="refresh" content={`0;url=/${defaultLocale}/`} />
      <Link href={`/${defaultLocale}/`}>Español</Link> · <Link href="/en/">English</Link>
    </p>
  );
}
