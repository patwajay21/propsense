export function Badge({ label, tone }: { label: string; tone?: "mint" | "amber" | "rose" }) {
  const toneClass = tone === "amber" ? "bg-[var(--amber-400)]" : tone === "rose" ? "bg-[var(--rose-400)]" : "bg-[var(--mint-500)]";

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold text-[var(--ink-950)] ${toneClass}`}>
      {label}
    </span>
  );
}
