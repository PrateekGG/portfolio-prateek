import { profile } from "../data/portfolioData";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[var(--color-bg)]">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />

      <div
        className="float-slow absolute -left-24 top-10 h-72 w-72 rounded-full opacity-30 blur-3xl"
        style={{ background: "var(--color-accent)" }}
      />
      <div
        className="float-slow absolute -right-16 top-40 h-80 w-80 rounded-full opacity-25 blur-3xl"
        style={{ background: "var(--color-accent-2)", animationDelay: "2.5s" }}
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 sm:py-28 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-32">
        <div className="text-center md:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-1.5 font-mono text-xs font-medium text-[var(--color-ink-soft)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            available for internship opportunities
          </p>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-[var(--color-ink)] sm:text-5xl lg:text-6xl">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-2)] bg-clip-text text-transparent">
              {profile.name}
            </span>
          </h1>
          <p className="mt-3 font-mono text-lg font-medium text-[var(--color-accent)] sm:text-xl">
            &gt; {profile.title}
          </p>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[var(--color-ink-soft)] sm:text-lg md:mx-0">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start">
            <a
              href="#projects"
              className="w-full rounded-md bg-[var(--color-accent)] px-6 py-3 text-center text-sm font-semibold text-[#06141c] shadow-[0_0_0_0_rgba(45,212,238,0)] transition-all hover:bg-[var(--color-accent-dark)] hover:shadow-[0_0_24px_2px_rgba(45,212,238,0.35)] sm:w-auto"
            >
              View my projects
            </a>
            <a
              href="#contact"
              className="w-full rounded-md border border-[var(--color-border)] px-6 py-3 text-center text-sm font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent-2)] hover:text-[var(--color-accent-2)] sm:w-auto"
            >
              Get in touch
            </a>
          </div>

          <p className="mt-6 font-mono text-sm text-[var(--color-ink-dim)]">
            <span className="text-[var(--color-accent-2)]">$</span> location --show
            <br />
            {profile.location}
          </p>
        </div>

        <div className="mx-auto flex w-full max-w-md items-center justify-center md:mx-0 md:max-w-none">
          <div className="w-full max-w-sm overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl shadow-black/40 sm:max-w-md">
            <div className="flex items-center gap-1.5 border-b border-[var(--color-border)] bg-[var(--color-surface-alt)] px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
              <span className="ml-2 font-mono text-xs text-[var(--color-ink-dim)]">whoami.sh</span>
            </div>
            <div className="space-y-2 px-5 py-6 font-mono text-sm leading-relaxed">
              <p className="text-[var(--color-ink-dim)]">
                <span className="text-[var(--color-accent-2)]">$</span> whoami
              </p>
              <p className="text-[var(--color-ink)]">prateek-bansal</p>
              <p className="mt-3 text-[var(--color-ink-dim)]">
                <span className="text-[var(--color-accent-2)]">$</span> cat role.txt
              </p>
              <p className="text-[var(--color-accent)]">Full-Stack Web Developer</p>
              <p className="mt-3 text-[var(--color-ink-dim)]">
                <span className="text-[var(--color-accent-2)]">$</span> ./stack.sh --core
              </p>
              <p className="text-[var(--color-ink)]">
                React <span className="text-[var(--color-ink-dim)]">·</span> Next.js{" "}
                <span className="text-[var(--color-ink-dim)]">·</span> Node.js{" "}
                <span className="text-[var(--color-ink-dim)]">·</span> MongoDB
              </p>
              <p className="mt-3 text-[var(--color-ink-dim)]">
                <span className="text-[var(--color-accent-2)]">$</span>{" "}
                <span className="caret-blink">▍</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
