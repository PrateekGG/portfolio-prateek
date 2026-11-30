import { projects } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="bg-[var(--color-bg)] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="projects"
          title="Things I've built"
          description="Production-facing web applications and open-source developer tools."
        />

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] transition-all hover:border-[var(--color-accent)]/50 hover:shadow-[0_0_30px_-8px_rgba(45,212,238,0.25)]"
            >
              {project.images && project.images.length > 0 && (
                <div className="border-b border-[var(--color-border)] bg-[var(--color-surface-alt)]">
                  <div className="flex items-center gap-1.5 px-4 py-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
                    <span className="ml-2 font-mono text-xs text-[var(--color-ink-dim)]">
                      {project.title.toLowerCase().replace(/\s+/g, "-")}
                    </span>
                  </div>
                  <div
                    className={`grid gap-px bg-[var(--color-border)] ${
                      project.images.length > 1 ? "grid-cols-2" : "grid-cols-1"
                    }`}
                  >
                    {project.images.map((src, i) => (
                      <div key={src} className="aspect-video overflow-hidden bg-[var(--color-bg)]">
                        <img
                          src={src}
                          alt={`${project.title} screenshot ${i + 1}`}
                          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl font-bold text-[var(--color-ink)]">{project.title}</h3>
                  <span className="whitespace-nowrap rounded-md bg-[var(--color-surface-alt)] px-3 py-1 font-mono text-xs font-medium text-[var(--color-ink-dim)] ring-1 ring-[var(--color-border)]">
                    {project.period}
                  </span>
                </div>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-ink-soft)] sm:text-base">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-[var(--color-accent-2-soft)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--color-accent-2)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex gap-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-dark)]"
                    >
                      live site
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M7 17L17 7M17 7H8M17 7v9" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-dark)]"
                    >
                      source
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M7 17L17 7M17 7H8M17 7v9" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  )}
                  {!project.liveUrl && !project.repoUrl && (
                    <span className="font-mono text-sm font-medium text-[var(--color-ink-dim)]">
                      private / client project
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
