import { notFound } from "next/navigation";
import { getContent, hasLocale } from "@/content";
import { buildHomeGraph } from "@/config/schema.config";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HeroSection } from "@/components/HeroSection";
import { ProblemVsSolution } from "@/components/ProblemVsSolution";
import { AuthorityAndExperience } from "@/components/AuthorityAndExperience";
import { ServicesGrid } from "@/components/ServicesGrid";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactExpress } from "@/components/ContactExpress";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const content = getContent(lang);
  return (
    <>
      <JsonLd data={buildHomeGraph(lang, content)} />
      <SiteHeader locale={lang} content={content} />
      <main id="contenido" className="flex-1">
        <HeroSection locale={lang} content={content} />
        <ProblemVsSolution content={content} />
        <AuthorityAndExperience content={content} />
        <ServicesGrid content={content} />
        <FaqAccordion content={content} />
        <ContactExpress locale={lang} content={content} />
      </main>
      <SiteFooter content={content} locale={lang} />
    </>
  );
}
