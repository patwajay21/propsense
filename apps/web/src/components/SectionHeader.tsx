export function SectionHeader({
  eyebrow,
  title,
  subtitle
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="space-y-2">
      <p className="text-xs uppercase tracking-[0.3em] text-[var(--ink-500)]">{eyebrow}</p>
      <h2 className="text-3xl font-semibold text-[var(--ink-950)] md:text-4xl">{title}</h2>
      {subtitle ? <p className="max-w-2xl text-base text-[var(--ink-500)]">{subtitle}</p> : null}
    </div>
  );
}
