export function PageHeading({
  index,
  label,
  title,
  intro,
}: {
  index: string;
  label?: string;
  title: string;
  intro: string;
}) {
  return (
    <header className="border-b border-line pb-10 pt-12 sm:pt-16 lg:pb-14 lg:pt-20">
      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        <span className="text-accent-strong">{index}</span>
        {label ? (
          <>
            <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
            <span>{label}</span>
          </>
        ) : null}
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-14">
        <h1 className="font-display text-[clamp(2.8rem,7vw,5.4rem)] font-medium leading-[0.92] tracking-[-0.045em]">
          {title}
        </h1>
        <p className="max-w-measure text-[15px] leading-relaxed text-muted">
          {intro}
        </p>
      </div>
    </header>
  );
}
