import type { SiteContent } from "@/content";
import { Section } from "./Section";

/**
 * Acordeón con <details name> nativo (exclusivo: solo uno abierto): cero JavaScript y contenido visible para crawlers.
 * Las mismas FAQs alimentan el FAQPage JSON-LD (schema.config.ts) y llms.txt.
 */
export function FaqAccordion({ content }: { content: SiteContent }) {
  const { faq } = content;
  return (
    <Section id="faq" title={faq.title} className="bg-surface-raised">
      <div className="mx-auto max-w-3xl divide-y divide-line rounded-card border border-line bg-surface">
        {faq.items.map((item, i) => (
          <details key={item.question} name="faq" className="group" open={i === 0}>
            <summary className="flex cursor-pointer items-start justify-between gap-6 p-6 font-semibold">
              <h3 className="text-left text-base sm:text-lg">{item.question}</h3>
              <span
                aria-hidden="true"
                className="faq-icon mt-1 text-xl leading-none text-accent transition-transform"
              >
                +
              </span>
            </summary>
            <p className="px-6 pb-6 text-ink-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
