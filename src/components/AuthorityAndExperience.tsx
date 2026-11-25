import type { ReactNode } from "react";
import type { SiteContent } from "@/content";
import { Section } from "./Section";

/**
 * `caseStudy` es el contenedor modular para incrustar el widget del caso de estudio
 * del consultorio dental al terminar la Fase 4. Mientras tanto muestra un aviso.
 */
export function AuthorityAndExperience({ content, caseStudy }: { content: SiteContent; caseStudy?: ReactNode }) {
  const { authority } = content;
  return (
    <Section id="experiencia" title={authority.title} intro={authority.intro} className="bg-surface-raised/40">
      <ul className="grid gap-6 md:grid-cols-3">
        {authority.highlights.map((h) => (
          <li key={h.title} className="rounded-card border border-line bg-surface p-6">
            <h3 className="font-semibold">{h.title}</h3>
            <p className="mt-2 text-ink-muted">{h.body}</p>
          </li>
        ))}
      </ul>
      <aside
        id="caso-de-estudio"
        aria-labelledby="caso-de-estudio-title"
        className="mt-10 scroll-mt-24 rounded-card border border-dashed border-accent/60 p-8 text-center"
      >
        <h3 id="caso-de-estudio-title" className="text-xl font-semibold">
          {authority.caseStudyTitle}
        </h3>
        {caseStudy ?? <p className="mx-auto mt-3 max-w-2xl text-ink-muted">{authority.caseStudyPending}</p>}
      </aside>
    </Section>
  );
}
