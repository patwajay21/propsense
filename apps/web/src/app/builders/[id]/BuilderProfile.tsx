"use client";

import { useEffect, useState } from "react";
import { SectionHeader } from "@/components/SectionHeader";
import type { Builder } from "@/lib/types";
import { getBuilder } from "@/lib/api";

function getRiskLabel(builder: Builder) {
  if (builder.isBlacklisted || builder.status === "BLACKLISTED") return "HIGH RISK";
  if ((builder.warnings?.length ?? 0) >= 2) return "Watchlist";
  return "Trusted";
}

export function BuilderProfile({ builderId }: { builderId: string }) {
  const [builder, setBuilder] = useState<Builder | null>(null);

  useEffect(() => {
    getBuilder(builderId).then(setBuilder);
  }, [builderId]);

  if (!builder) {
    return (
      <div className="glass-panel rounded-3xl p-8">
        <p className="text-sm text-[var(--ink-500)]">Loading builder profile...</p>
      </div>
    );
  }

  const riskLabel = getRiskLabel(builder);

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Builder profile"
        title={builder.name}
        subtitle={builder.summary ?? "Verified developer profile"}
      />

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="glass-panel rounded-3xl p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xl font-semibold">Trust overview</h3>
            <span className={`rounded-full px-4 py-1 text-xs font-semibold ${riskLabel === "HIGH RISK" ? "bg-[var(--rose-400)]" : "bg-[var(--mint-300)]"}`}>
              {riskLabel}
            </span>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-[var(--ink-500)]/20 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">Rating</p>
              <p className="mt-2 text-lg font-semibold">{builder.rating.toFixed(1)} / 5</p>
            </div>
            <div className="rounded-2xl border border-[var(--ink-500)]/20 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">Projects</p>
              <p className="mt-2 text-lg font-semibold">{builder.reviews?.length ?? 3}</p>
            </div>
            <div className="rounded-2xl border border-[var(--ink-500)]/20 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">Warnings</p>
              <p className="mt-2 text-lg font-semibold">{builder.warnings?.length ?? 0}</p>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold">Document verification</h4>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {(builder.documents ?? []).map((doc) => (
                <div key={doc.id} className="rounded-2xl border border-[var(--ink-500)]/20 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">{doc.type}</p>
                  <p className="mt-2 text-sm font-semibold text-[var(--ink-950)]">{doc.status}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-panel rounded-3xl p-6">
            <h3 className="text-lg font-semibold">Warnings and complaints</h3>
            <div className="mt-4 space-y-3">
              {(builder.warnings ?? []).map((warning) => (
                <div key={warning.id} className="rounded-2xl border border-[var(--ink-500)]/20 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">{warning.level}</p>
                  <p className="mt-2 text-sm text-[var(--ink-950)]">{warning.reason}</p>
                </div>
              ))}
              {builder.warnings?.length === 0 ? (
                <p className="text-sm text-[var(--ink-500)]">No complaints recorded.</p>
              ) : null}
            </div>
          </div>
          <div className="glass-panel rounded-3xl p-6">
            <h3 className="text-lg font-semibold">Recent reviews</h3>
            <div className="mt-4 space-y-3">
              {(builder.reviews ?? []).map((review) => (
                <div key={review.id} className="rounded-2xl border border-[var(--ink-500)]/20 p-4">
                  <p className="text-sm font-semibold">Rating {review.rating} / 5</p>
                  <p className="mt-2 text-sm text-[var(--ink-500)]">{review.comment}</p>
                </div>
              ))}
              {builder.reviews?.length === 0 ? (
                <p className="text-sm text-[var(--ink-500)]">No reviews submitted.</p>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
