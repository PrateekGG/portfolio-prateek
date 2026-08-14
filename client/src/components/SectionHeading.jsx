export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow && (
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)]">
          <span className="text-[var(--color-ink-dim)]">// </span>
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--color-ink)] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base text-[var(--color-ink-soft)] sm:text-lg">{description}</p>
      )}
    </div>
  );
}
