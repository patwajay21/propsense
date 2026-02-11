"use client";

import { useEffect, useState } from "react";
import { SectionHeader } from "@/components/SectionHeader";
import { AreaTrendChart } from "@/components/AreaTrendChart";
import type { AreaStat } from "@/lib/types";
import { getAreas } from "@/lib/api";

export default function AreasPage() {
  const [areas, setAreas] = useState<AreaStat[]>([]);
  const [selected, setSelected] = useState<AreaStat | null>(null);

  useEffect(() => {
    getAreas().then((data) => {
      setAreas(data);
      setSelected(data[0] ?? null);
    });
  }, []);

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Area intelligence"
        title="Ahmedabad market pulse"
        subtitle="Compare price trends, demand signals, and infrastructure scores across key neighborhoods."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
        <div className="glass-panel rounded-3xl p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">Areas</p>
          <div className="mt-4 space-y-3">
            {areas.map((area) => (
              <button
                key={area.id}
                type="button"
                onClick={() => setSelected(area)}
                className={`w-full rounded-2xl px-4 py-3 text-left text-sm font-semibold ${
                  selected?.id === area.id
                    ? "bg-[var(--ink-950)] text-white"
                    : "border border-[var(--ink-500)]/20 text-[var(--ink-950)]"
                }`}
              >
                {area.area}
              </button>
            ))}
          </div>
        </div>

        {selected ? (
          <div className="glass-panel rounded-3xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-2xl font-semibold">{selected.area}</h3>
              <span className="rounded-full bg-[var(--mint-300)] px-4 py-1 text-xs font-semibold text-[var(--ink-950)]">
                {selected.investmentRecommendation}
              </span>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-[var(--ink-500)]/20 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">Avg price / sq ft</p>
                <p className="mt-2 text-lg font-semibold">Rs {selected.avgPricePerSqft}</p>
              </div>
              <div className="rounded-2xl border border-[var(--ink-500)]/20 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">Demand score</p>
                <p className="mt-2 text-lg font-semibold">{selected.demandScore} / 100</p>
              </div>
              <div className="rounded-2xl border border-[var(--ink-500)]/20 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">Livability score</p>
                <p className="mt-2 text-lg font-semibold">{selected.livabilityScore} / 100</p>
              </div>
              <div className="rounded-2xl border border-[var(--ink-500)]/20 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">Infrastructure score</p>
                <p className="mt-2 text-lg font-semibold">{selected.infrastructureScore} / 100</p>
              </div>
            </div>
            <div className="mt-6">
              <AreaTrendChart data={selected.trend} />
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
