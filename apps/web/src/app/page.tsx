import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { MetricCard } from "@/components/MetricCard";
import { PropertyCard } from "@/components/PropertyCard";
import { getProperties } from "@/lib/api";

export default async function Home() {
  const properties = await getProperties();

  return (
    <div className="space-y-16">
      <section className="glass-panel rounded-[32px] p-8 md:p-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-6">
            <SectionHeader
              eyebrow="Real estate intelligence"
              title="Confident moves in Ahmedabad property"
              subtitle="PropSense blends area analytics, builder trust signals, and mock price predictions to help you shortlist faster."
            />
            <div className="flex flex-wrap gap-4">
              <Link
                href="/properties"
                className="rounded-full bg-[var(--ink-950)] px-6 py-3 text-sm font-semibold text-white"
              >
                Explore properties
              </Link>
              <Link
                href="/areas"
                className="rounded-full border border-[var(--ink-500)]/30 px-6 py-3 text-sm font-semibold text-[var(--ink-950)]"
              >
                View area analytics
              </Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <MetricCard label="Active listings" value="128" hint="Across 12 Ahmedabad zones" />
            <MetricCard label="Builder trust index" value="4.2 / 5" hint="Verified projects only" />
            <MetricCard label="Prediction accuracy" value="Mock 74%" hint="ML-ready pipeline" />
            <MetricCard label="Demand pulse" value="High" hint="Satellite + Prahlad Nagar" />
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeader
          eyebrow="Curated shortlist"
          title="Featured properties"
          subtitle="Top performing listings with mock prediction data and verified builder history."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {properties.slice(0, 2).map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="glass-panel rounded-3xl p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">Area intelligence</p>
          <h3 className="mt-3 text-xl font-semibold">Live demand and livability scores</h3>
          <p className="mt-2 text-sm text-[var(--ink-500)]">
            Compare infrastructure, livability, and investment signals across Ahmedabad.
          </p>
        </div>
        <div className="glass-panel rounded-3xl p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">Builder trust</p>
          <h3 className="mt-3 text-xl font-semibold">Transparent project history</h3>
          <p className="mt-2 text-sm text-[var(--ink-500)]">
            Document verification, warnings, and review sentiment in one view.
          </p>
        </div>
        <div className="glass-panel rounded-3xl p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">Mock predictions</p>
          <h3 className="mt-3 text-xl font-semibold">ML-ready forecast layer</h3>
          <p className="mt-2 text-sm text-[var(--ink-500)]">
            Dummy forecasts today, plug-and-play ML predictions tomorrow.
          </p>
        </div>
      </section>
    </div>
  );
}
