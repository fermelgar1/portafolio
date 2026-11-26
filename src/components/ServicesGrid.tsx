import type { SiteContent } from "@/content";
import { Section } from "./Section";
import { Icon } from "./Icon";

export function ServicesGrid({ content }: { content: SiteContent }) {
  const { services } = content;
  return (
    <Section id="servicios" title={services.title} intro={services.intro}>
      <ul className="grid gap-6 lg:grid-cols-3">
        {services.packages.map((pkg) => (
          <li key={pkg.id}>
            <article
              id={pkg.id}
              className={`lift flex h-full flex-col rounded-card border bg-surface-raised p-7 ${
                pkg.featured ? "border-brand ring-1 ring-brand" : "border-line"
              }`}
            >
              <p className="text-sm font-medium uppercase tracking-wide text-accent">{pkg.billing}</p>
              <h3 className="mt-2 text-2xl font-bold">{pkg.name}</h3>
              <p className="mt-3 text-ink-muted">{pkg.description}</p>
              <p className="mt-6 text-2xl font-semibold">{pkg.price}</p>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {pkg.deliverables.map((d) => (
                  <li key={d} className="flex gap-3">
                    <Icon name="check" className="mt-0.5 size-4 text-positive" />
                    {d}
                  </li>
                ))}
              </ul>
              <a
                href="#contacto"
                className={`mt-8 rounded-lg px-5 py-3 text-center font-semibold transition-colors ${
                  pkg.featured ? "bg-brand text-brand-ink hover:bg-brand-700" : "border border-line hover:border-ink"
                }`}
              >
                {services.cta}
                <span className="sr-only">: {pkg.name}</span>
              </a>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
