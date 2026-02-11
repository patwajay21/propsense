"use client";

import { useEffect, useState } from "react";
import { SectionHeader } from "@/components/SectionHeader";
import type { Builder } from "@/lib/types";

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api";

export default function AdminDashboard() {
  const [builders, setBuilders] = useState<Builder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedBuilder, setSelectedBuilder] = useState<Builder | null>(null);
  const [warningReason, setWarningReason] = useState("");
  const [warningLevel, setWarningLevel] = useState("MINOR");

  useEffect(() => {
    const token = localStorage.getItem("propsense_token");
    const userRole = localStorage.getItem("user_role");

    if (!token || userRole !== "ADMIN") {
      setError("Admin access required.");
      setLoading(false);
      return;
    }

    fetch(`${baseUrl}/builders`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setBuilders(data || []))
      .catch(() => setError("Failed to load builders"))
      .finally(() => setLoading(false));
  }, []);

  const handleVerifyDocument = async (docId: string) => {
    const token = localStorage.getItem("propsense_token");
    if (!token) return;

    try {
      const res = await fetch(`${baseUrl}/admin/documents/${docId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: "VERIFIED" })
      });

      if (res.ok) {
        setBuilders(
          builders.map((b) => ({
            ...b,
            documents: (b.documents || []).map((d) => (d.id === docId ? { ...d, status: "VERIFIED" } : d))
          }))
        );
      }
    } catch (err) {
      console.error("Verification failed");
    }
  };

  const handleAddWarning = async (builderId: string) => {
    const token = localStorage.getItem("propsense_token");
    if (!token || !warningReason) {
      setError("Please provide a reason");
      return;
    }

    try {
      const res = await fetch(`${baseUrl}/admin/builders/${builderId}/warnings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ level: warningLevel, reason: warningReason })
      });

      if (res.ok) {
        const { builder } = await res.json();
        setBuilders(builders.map((b) => (b.id === builderId ? builder : b)));
        setWarningReason("");
        setSelectedBuilder(null);
      }
    } catch (err) {
      setError("Failed to add warning");
    }
  };

  const handleBlacklist = async (builderId: string) => {
    const token = localStorage.getItem("propsense_token");
    if (!token) return;

    try {
      const res = await fetch(`${baseUrl}/admin/builders/${builderId}/blacklist`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` }
      });

      if (res.ok) {
        const updated = await res.json();
        setBuilders(builders.map((b) => (b.id === builderId ? updated : b)));
        setSelectedBuilder(updated);
      }
    } catch (err) {
      setError("Failed to blacklist builder");
    }
  };

  if (loading) return <p className="text-center py-10">Loading...</p>;
  if (error && !builders.length) return <p className="text-red-600 py-10">{error}</p>;

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Admin Dashboard"
        title="Verify builders & manage compliance"
        subtitle="Review documents, add warnings, and blacklist non-compliant builders."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div>
          <h3 className="text-lg font-semibold mb-4">Builders</h3>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {builders.map((builder) => (
              <button
                key={builder.id}
                onClick={() => setSelectedBuilder(builder)}
                className={`w-full text-left rounded-2xl border p-4 transition ${
                  selectedBuilder?.id === builder.id
                    ? "border-[var(--ink-950)] bg-[var(--ink-950)] text-white"
                    : "border-[var(--ink-500)]/20 hover:border-[var(--ink-500)]/40"
                }`}
              >
                <p className="font-semibold">{builder.name}</p>
                <p className={`text-sm ${selectedBuilder?.id === builder.id ? "opacity-90" : "text-[var(--ink-500)]"}`}>
                  {builder.status}
                </p>
                {builder.isBlacklisted && (
                  <span className="inline-block mt-2 px-2 py-1 bg-red-200 text-red-800 text-xs rounded font-medium">
                    BLACKLISTED
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {selectedBuilder && (
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-panel rounded-3xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">{selectedBuilder.name}</h3>
                {!selectedBuilder.isBlacklisted && (
                  <button
                    onClick={() => handleBlacklist(selectedBuilder.id)}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700"
                  >
                    Blacklist
                  </button>
                )}
              </div>
              <p className="text-sm text-[var(--ink-500)]">Status: {selectedBuilder.status}</p>
              <p className="text-sm text-[var(--ink-500)]">Rating: {selectedBuilder.rating}/5</p>
            </div>

            <div className="glass-panel rounded-3xl p-6">
              <h4 className="font-semibold mb-4">Documents ({selectedBuilder.documents?.length || 0})</h4>
              <div className="space-y-3">
                {(selectedBuilder.documents || []).map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between rounded-2xl border border-[var(--ink-500)]/20 p-4">
                    <div>
                      <p className="font-medium">{doc.type}</p>
                      <p className="text-sm text-[var(--ink-500)]">
                        Status: {doc.status}
                      </p>
                    </div>
                    {doc.status === "UNDER_REVIEW" && (
                      <button
                        onClick={() => handleVerifyDocument(doc.id)}
                        className="px-3 py-1 bg-green-600 text-white rounded text-sm font-medium hover:bg-green-700"
                      >
                        Verify
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel rounded-3xl p-6">
              <h4 className="font-semibold mb-4">Warnings ({selectedBuilder.warnings?.length || 0})</h4>
              <div className="space-y-3">
                {(selectedBuilder.warnings || []).map((w) => (
                  <div key={w.id} className="rounded-2xl border border-[var(--ink-500)]/20 p-4">
                    <p className="font-medium">{w.reason}</p>
                    <p className="text-sm text-[var(--ink-500)]">Level: {w.level}</p>
                  </div>
                ))}
              </div>

              {!selectedBuilder.isBlacklisted && (
                <div className="mt-4 space-y-3">
                  <select
                    value={warningLevel}
                    onChange={(e) => setWarningLevel(e.target.value)}
                    className="w-full rounded-2xl border border-[var(--ink-500)]/20 bg-white/70 px-4 py-2 text-sm"
                  >
                    <option>MINOR</option>
                    <option>REPEAT</option>
                    <option>BLACKLISTED</option>
                  </select>
                  <textarea
                    value={warningReason}
                    onChange={(e) => setWarningReason(e.target.value)}
                    placeholder="Reason for warning..."
                    className="w-full rounded-2xl border border-[var(--ink-500)]/20 bg-white/70 px-4 py-2 text-sm"
                    rows={3}
                  />
                  <button
                    onClick={() => handleAddWarning(selectedBuilder.id)}
                    className="w-full px-4 py-2 bg-[var(--ink-950)] text-white rounded-2xl font-medium hover:opacity-90"
                  >
                    Add Warning
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
