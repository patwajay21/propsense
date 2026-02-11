"use client";

import { useEffect, useMemo, useState } from "react";
import { PropertyCard } from "@/components/PropertyCard";
import type { Property } from "@/lib/types";
import { getProperties } from "@/lib/api";

const currencyFormatter = new Intl.NumberFormat("en-IN");

export function PropertyExplorer() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [area, setArea] = useState("All");
  const [type, setType] = useState("All");
  const [budget, setBudget] = useState(20000000);
  const [compareIds, setCompareIds] = useState<string[]>([]);

  useEffect(() => {
    getProperties().then(setProperties);
  }, []);

  const areaOptions = useMemo(() => {
    return Array.from(new Set(properties.map((property) => property.area))).sort();
  }, [properties]);

  const typeOptions = useMemo(() => {
    return Array.from(new Set(properties.map((property) => property.type))).sort();
  }, [properties]);

  const filtered = useMemo(() => {
    return properties.filter((property) => {
      const areaMatch = area === "All" || property.area === area;
      const typeMatch = type === "All" || property.type === type;
      const budgetMatch = property.price <= budget;
      return areaMatch && typeMatch && budgetMatch;
    });
  }, [properties, area, type, budget]);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const compared = filtered.filter((property) => compareIds.includes(property.id));

  return (
    <div className="space-y-8">
      <div className="glass-panel rounded-3xl p-6">
        <div className="grid gap-4 md:grid-cols-4">
          <label className="text-sm text-[var(--ink-500)]">
            Area
            <select
              value={area}
              onChange={(event) => setArea(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-[var(--ink-500)]/20 bg-white/70 px-4 py-2 text-sm"
            >
              <option>All</option>
              {areaOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label className="text-sm text-[var(--ink-500)]">
            Type
            <select
              value={type}
              onChange={(event) => setType(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-[var(--ink-500)]/20 bg-white/70 px-4 py-2 text-sm"
            >
              <option>All</option>
              {typeOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label className="text-sm text-[var(--ink-500)]">
            Budget up to
            <input
              type="range"
              min={5000000}
              max={20000000}
              step={500000}
              value={budget}
              onChange={(event) => setBudget(Number(event.target.value))}
              className="mt-3 w-full"
            />
            <p className="mt-2 text-sm text-[var(--ink-950)]">Rs {currencyFormatter.format(budget)}</p>
          </label>
          <div className="text-sm text-[var(--ink-500)]">
            Compare list
            <div className="mt-2 rounded-2xl border border-dashed border-[var(--ink-500)]/40 px-4 py-6 text-center text-xs">
              {compareIds.length === 0 ? "Select properties to compare" : `${compareIds.length} selected`}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {filtered.map((property) => (
          <div key={property.id} className="space-y-4">
            <PropertyCard property={property} />
            <button
              type="button"
              onClick={() => toggleCompare(property.id)}
              className={`w-full rounded-2xl px-4 py-2 text-sm font-semibold ${
                compareIds.includes(property.id)
                  ? "bg-[var(--ink-950)] text-white"
                  : "border border-[var(--ink-500)]/30 text-[var(--ink-950)]"
              }`}
            >
              {compareIds.includes(property.id) ? "Remove from compare" : "Add to compare"}
            </button>
          </div>
        ))}
      </div>

      {compared.length > 0 ? (
        <div className="glass-panel rounded-3xl p-6">
          <h3 className="text-xl font-semibold">Comparison snapshot</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {compared.map((property) => (
              <div key={property.id} className="rounded-2xl border border-[var(--ink-500)]/20 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">{property.area}</p>
                <p className="mt-2 text-lg font-semibold text-[var(--ink-950)]">{property.title}</p>
                <p className="mt-1 text-sm text-[var(--ink-500)]">Rs {currencyFormatter.format(property.price)}</p>
                <p className="mt-1 text-sm text-[var(--ink-500)]">{property.bedrooms} bed, {property.sqft} sq ft</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
