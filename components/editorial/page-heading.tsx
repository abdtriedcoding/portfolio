export function PageHeading({
  index,
  title,
  intro,
}: {
  index: string;
  title: string;
  intro: string;
}) {
  return (
    <header className="pt-12 sm:pt-16 lg:pt-24">
      <div className="flex items-center gap-3 text-[11px] tracking-[0.04em] text-faint">
        <span className="tabular-nums">{index}</span>
        <span aria-hidden="true" className="h-px w-10 bg-line" />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-12">
        <h1 className="font-display text-[clamp(3rem,6vw,5.6rem)] leading-[0.94] tracking-[-0.04em]">
          {title}
        </h1>
        <p className="max-w-measure text-[15px] leading-relaxed text-muted">
          {intro}
        </p>
      </div>
    </header>
  );
}
