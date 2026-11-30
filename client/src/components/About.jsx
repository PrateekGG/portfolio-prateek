import { about, experience, profile } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="bg-[var(--color-bg)] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="about-me" title="A bit about my background" />

        <div className="mt-12 grid gap-10 md:grid-cols-5 md:gap-12">
          <div className="md:col-span-3">
            <p className="text-base leading-relaxed text-[var(--color-ink-soft)] sm:text-lg">
              {about.summary}
            </p>

            <a
              href={profile.resumeUrl}
              download
              className="mt-6 inline-flex items-center gap-2 rounded-md border border-[var(--color-border)] px-5 py-2.5 font-mono text-sm font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              download résumé
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>

            {experience.length > 0 && (
              <div className="mt-10 border-t border-[var(--color-border)] pt-6">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
                  experience
                </h3>
                <ul className="mt-4 space-y-4">
                  {experience.map((item) => (
                    <li
                      key={`${item.role}-${item.project}`}
                      className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-[var(--color-ink)]">{item.role}</p>
                        <span className="font-mono text-xs text-[var(--color-ink-dim)]">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-[var(--color-ink-soft)]">{item.project}</p>
                      <p className="mt-1 font-mono text-xs text-[var(--color-ink-dim)]">
                        {item.location}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
              education
            </h3>
            <p className="mt-3 font-semibold text-[var(--color-ink)]">{about.education.degree}</p>
            <p className="mt-1 text-sm text-[var(--color-ink-soft)]">{about.education.school}</p>
            <p className="mt-1 font-mono text-xs text-[var(--color-ink-dim)]">
              {about.education.location} · {about.education.period}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {about.education.coursework.map((c) => (
                <span
                  key={c}
                  className="rounded-md bg-[var(--color-surface-alt)] px-3 py-1 font-mono text-xs font-medium text-[var(--color-ink-soft)] ring-1 ring-[var(--color-border)]"
                >
                  {c}
                </span>
              ))}
            </div>

            {about.certifications.length > 0 && (
              <div className="mt-6 border-t border-[var(--color-border)] pt-4">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
                  certifications
                </h3>
                <ul className="mt-3 space-y-1">
                  {about.certifications.map((c) => (
                    <li key={c.name} className="text-sm text-[var(--color-ink-soft)]">
                      <span className="font-medium text-[var(--color-ink)]">{c.name}</span> — {c.issuer} ({c.date})
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
