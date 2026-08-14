import { skillGroups } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

const palette = [
  { text: "text-[var(--color-accent)]", bg: "bg-[var(--color-accent-soft)]", ring: "ring-[var(--color-accent)]/25" },
  { text: "text-[var(--color-accent-2)]", bg: "bg-[var(--color-accent-2-soft)]", ring: "ring-[var(--color-accent-2)]/25" },
  { text: "text-[var(--color-accent-3)]", bg: "bg-[var(--color-accent-3-soft)]", ring: "ring-[var(--color-accent-3)]/25" },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-[var(--color-bg-alt)] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="skills-and-tools"
          title="What I work with"
          description="The languages, frameworks, and tools I use to design, build, and ship full-stack applications."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const c = palette[i % palette.length];
            return (
              <div
                key={group.label}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors hover:border-[var(--color-border-hover)]"
              >
                <h3 className={`font-mono text-xs font-semibold uppercase tracking-wide ${c.text}`}>
                  {group.label}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-md px-3 py-1.5 font-mono text-sm font-medium ${c.text} ${c.bg} ring-1 ${c.ring}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
