type Props = { label: string; title: string; subtitle?: string };

export function SectionHeading({ label, title, subtitle }: Props) {
  return (
    <div className="mb-10 flex flex-col gap-3">
      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-bright">
        // {label}
      </span>
      <h2 className="font-heading text-3xl font-bold tracking-[-0.02em] text-text md:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="max-w-2xl text-base leading-7 text-muted">{subtitle}</p>
      ) : null}
    </div>
  );
}