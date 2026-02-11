"use client";

import { useEffect, useState } from "react";
import { SectionHeader } from "@/components/SectionHeader";
import type { Property } from "@/lib/types";

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api";

export default function DashboardPage() {
  const [favorites, setFavorites] = useState<Property[]>([]);
  const [message, setMessage] = useState("Loading favorites...");

  useEffect(() => {
    const token = localStorage.getItem("propsense_token");
    if (!token) {
      setMessage("Sign in to view favorites.");
      return;
    }

    fetch(`${baseUrl}/favorites`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        const list = (data ?? []).map((item: { property: Property }) => item.property);
        setFavorites(list);
        setMessage(list.length ? "" : "No favorites yet.");
      })
      .catch(() => setMessage("Unable to load favorites."));
  }, []);

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="User dashboard"
        title="Your saved insights"
        subtitle="Track favorites, revisit predictions, and monitor builder updates."
      />

      <div className="glass-panel rounded-3xl p-6">
        <h3 className="text-xl font-semibold">Favorites</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {favorites.map((property) => (
            <div key={property.id} className="rounded-2xl border border-[var(--ink-500)]/20 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">{property.area}</p>
              <p className="mt-2 text-lg font-semibold text-[var(--ink-950)]">{property.title}</p>
              <p className="mt-1 text-sm text-[var(--ink-500)]">Rs {property.price.toLocaleString()}</p>
            </div>
          ))}
          {favorites.length === 0 ? <p className="text-sm text-[var(--ink-500)]">{message}</p> : null}
        </div>
      </div>

      <div className="glass-panel rounded-3xl p-6">
        <h3 className="text-xl font-semibold">Prediction watchlist</h3>
        <p className="mt-2 text-sm text-[var(--ink-500)]">
          Watch mocked forecasts and refresh once the ML model goes live.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-[var(--ink-500)]/20 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">Satellite</p>
            <p className="mt-2 text-lg font-semibold">+6.4% / year</p>
          </div>
          <div className="rounded-2xl border border-[var(--ink-500)]/20 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">Prahlad Nagar</p>
            <p className="mt-2 text-lg font-semibold">+6.8% / year</p>
          </div>
          <div className="rounded-2xl border border-[var(--ink-500)]/20 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">Bopal</p>
            <p className="mt-2 text-lg font-semibold">+5.9% / year</p>
          </div>
        </div>
      </div>
    </div>
  );
}
