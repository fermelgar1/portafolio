import type { SiteContent } from "@/content";
import { Icon } from "./Icon";
import { Section } from "./Section";

/** Proyectos de la página Sobre mí. El orden es el del JSON (el primero = más reciente/destacado). */
export function ProjectsList({ about, className }: { about: SiteContent["about"]; className?: string }) {
  return (
    <Section id="proyectos" title={about.projectsTitle} intro={about.projectsIntro} className={className}>
      <ul className="mx-auto max-w-3xl space-y-6">
        {about.projects.map((project) => (
          <li key={project.id}>
            <article
              id={project.id}
              aria-labelledby={`${project.id}-title`}
              className={`scroll-mt-20 rounded-card border bg-surface-raised p-6 sm:p-7 ${
                project.featured ? "border-brand ring-1 ring-brand" : "border-line"
              }`}
            >
              {project.status && (
                <p className="inline-flex items-center gap-2 rounded-full border border-line px-2.5 py-0.5 text-xs font-medium text-ink-muted">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                  {project.status}
                </p>
              )}
              <h3 id={`${project.id}-title`} className="mt-3 text-xl font-bold text-balance">
                {project.title}
              </h3>
              <p className="mt-2 text-ink-muted text-pretty">{project.summary}</p>
              <dl className="mt-5 space-y-3 text-sm">
                {project.details.map((d) => (
                  <div key={d.label}>
                    <dt className="font-semibold">{d.label}</dt>
                    <dd className="mt-0.5 text-ink-muted">{d.body}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag} className="rounded-md border border-line px-2 py-1 font-mono text-xs text-ink-muted">
                    {tag}
                  </li>
                ))}
              </ul>
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  rel="noopener"
                  target="_blank"
                  className="mt-6 inline-flex items-center gap-2 font-semibold underline hover:text-ink"
                >
                  {about.projectsRepoCta}
                  <span className="sr-only">: {project.title}</span>
                  <Icon name="arrow-right" className="size-4" />
                </a>
              )}
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
