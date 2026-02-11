export function MetricCard({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="glass-panel rounded-2xl p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-[var(--ink-950)]">{value}</p>
      {hint ? <p className="mt-1 text-sm text-[var(--ink-500)]">{hint}</p> : null}
    </div>
  );
}
