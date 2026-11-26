import type { SiteContent } from "@/content";
import { Section } from "./Section";

export function ProblemVsSolution({ content }: { content: SiteContent }) {
  const { problem } = content;
  return (
    <Section id="metodo" title={problem.title} intro={problem.intro}>
      <div className="grid gap-6 md:grid-cols-2">
        <article className="lift rounded-card border border-line bg-surface-raised p-7">
          <h3 className="text-xl font-semibold">{problem.traditionalTitle}</h3>
          <ul className="mt-5 space-y-3">
            {problem.traditional.map((item) => (
              <li key={item} className="flex gap-3 text-ink-muted">
                <span aria-hidden="true" className="font-bold text-negative">✕</span>
                {item}
              </li>
            ))}
          </ul>
        </article>
        <article className="lift rounded-card border border-brand/60 bg-surface-raised p-7">
          <h3 className="text-xl font-semibold">{problem.omnichannelTitle}</h3>
          <ol className="mt-5 space-y-3">
            {problem.omnichannel.map((item, i) => (
              <li key={item} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-positive/15 text-xs font-bold text-positive"
                >
                  {i + 1}
                </span>
                {item}
              </li>
            ))}
          </ol>
        </article>
      </div>
    </Section>
  );
}
