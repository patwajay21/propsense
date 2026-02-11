"use client";

import { useEffect, useState } from "react";
import { SectionHeader } from "@/components/SectionHeader";
import { PredictionChart } from "@/components/PredictionChart";
import { MapPreview } from "@/components/MapPreview";
import type { Prediction, Property } from "@/lib/types";
import { getPredictions, getProperty } from "@/lib/api";

export function PropertyDetail({ propertyId }: { propertyId: string }) {
  const [property, setProperty] = useState<Property | null>(null);
  const [predictions, setPredictions] = useState<Prediction[]>([]);

  useEffect(() => {
    getProperty(propertyId).then(setProperty);
    getPredictions(propertyId).then(setPredictions);
  }, [propertyId]);

  if (!property) {
    return (
      <div className="glass-panel rounded-3xl p-8">
        <p className="text-sm text-[var(--ink-500)]">Loading property...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Property detail"
        title={property.title}
        subtitle={`${property.area} | Rs ${property.price.toLocaleString()} | ${property.sqft} sq ft`}
      />

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="glass-panel rounded-3xl p-6">
          <h3 className="text-xl font-semibold">Mock price predictions</h3>
          <p className="mt-2 text-sm text-[var(--ink-500)]">
            Dummy forecast values for 1, 2, 5, and 10 years. ML-ready service can replace this later.
          </p>
          <div className="mt-6">
            <PredictionChart data={predictions} />
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {predictions.map((item) => (
              <div key={item.horizonYears} className="rounded-2xl border border-[var(--ink-500)]/20 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">{item.horizonYears} year</p>
                <p className="mt-2 text-lg font-semibold text-[var(--ink-950)]">Rs {item.predictedPrice.toLocaleString()}</p>
                <p className="mt-1 text-sm text-[var(--ink-500)]">Growth {item.growthPercent}%</p>
                <p className="text-sm text-[var(--ink-500)]">Confidence {Math.round(item.confidence * 100)}%</p>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <div className="glass-panel rounded-3xl p-6">
            <h3 className="text-xl font-semibold">Property snapshot</h3>
            <div className="mt-4 grid gap-3 text-sm text-[var(--ink-500)]">
              <div className="flex justify-between">
                <span>Bedrooms</span>
                <span className="font-semibold text-[var(--ink-950)]">{property.bedrooms}</span>
              </div>
              <div className="flex justify-between">
                <span>Bathrooms</span>
                <span className="font-semibold text-[var(--ink-950)]">{property.bathrooms}</span>
              </div>
              <div className="flex justify-between">
                <span>Price per sq ft</span>
                <span className="font-semibold text-[var(--ink-950)]">Rs {property.pricePerSqft}</span>
              </div>
              <div className="flex justify-between">
                <span>Builder</span>
                <span className="font-semibold text-[var(--ink-950)]">{property.builder?.name ?? "Verified Builder"}</span>
              </div>
            </div>
          </div>
          <MapPreview lat={property.lat} lng={property.lng} />
        </div>
      </div>
    </div>
  );
}
