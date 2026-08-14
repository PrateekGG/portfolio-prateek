import { profile } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 font-mono text-sm text-[var(--color-ink-dim)] sm:flex-row sm:justify-between sm:px-8">
        <p>
          <span className="text-[var(--color-accent)]">©</span> {new Date().getFullYear()} {profile.name}
        </p>
        <div className="flex gap-5">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-[var(--color-accent)]">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-[var(--color-accent)]">
            GitHub
          </a>
          <a href={`mailto:${profile.email}`} className="hover:text-[var(--color-accent)]">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
