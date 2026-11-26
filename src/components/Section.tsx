import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}

/** <section> semántica con <h2> enlazado por aria-labelledby. */
export function Section({ id, title, intro, children, className = "" }: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={`scroll-mt-20 py-20 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-5">
        <header className="mx-auto mb-12 max-w-3xl text-center">
          <h2 id={headingId} className="font-display text-heading font-bold tracking-tight text-balance">
            {title}
          </h2>
          {intro && <p className="mt-4 text-lead text-pretty text-ink-muted">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
