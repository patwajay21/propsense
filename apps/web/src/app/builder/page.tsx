"use client";

import { useEffect, useState } from "react";
import { SectionHeader } from "@/components/SectionHeader";
import type { Property, BuilderDocument } from "@/lib/types";

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api";

export default function BuilderPortal() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [documents, setDocuments] = useState<BuilderDocument[]>([]);
  const [builderId, setBuilderId] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [uploadingDoc, setUploadingDoc] = useState(false);
  const [error, setError] = useState("");
  const [docType, setDocType] = useState("RERA");

  useEffect(() => {
    const token = localStorage.getItem("propsense_token");
    const builder = localStorage.getItem("builder_id");

    if (!token || !builder) {
      setError("Sign in as a builder to access this page.");
      setLoading(false);
      return;
    }

    setBuilderId(builder);

    fetch(`${baseUrl}/builders/${builder}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) {
          setProperties(data.properties || []);
          setDocuments(data.documents || []);
        }
      })
      .catch((err) => setError("Failed to load builder data"))
      .finally(() => setLoading(false));
  }, []);

  const handleDocumentUpload = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const token = localStorage.getItem("propsense_token");
    if (!token) {
      setError("Not authenticated");
      return;
    }

    const formData = new FormData(e.currentTarget);
    const file = formData.get("file") as File;

    if (!file) {
      setError("Please select a file");
      return;
    }

    const uploadForm = new FormData();
    uploadForm.append("file", file);
    uploadForm.append("type", docType);

    setUploadingDoc(true);
    try {
      const res = await fetch(`${baseUrl}/builders/${builderId}/documents`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: uploadForm
      });

      if (res.ok) {
        const newDoc = await res.json();
        setDocuments([...documents, newDoc]);
        setError("");
      } else {
        setError("Failed to upload document");
      }
    } catch (err) {
      setError("Upload error");
    } finally {
      setUploadingDoc(false);
    }
  };

  if (loading) return <p className="text-center py-10">Loading...</p>;
  if (error && !properties.length) return <p className="text-red-600 py-10">{error}</p>;

  const getDocStatus = (status: string) => {
    if (status === "VERIFIED") return "bg-green-100 text-green-800";
    if (status === "UNDER_REVIEW") return "bg-yellow-100 text-yellow-800";
    return "bg-red-100 text-red-800";
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Builder Portal"
        title="Manage your properties & credentials"
        subtitle="Upload documents for verification and list properties for sale."
      />

      <div className="glass-panel rounded-3xl p-6">
        <h3 className="text-xl font-semibold">Your Properties</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {properties.length > 0 ? (
            properties.map((prop) => (
              <div key={prop.id} className="rounded-2xl border border-[var(--ink-500)]/20 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">{prop.area}</p>
                <p className="mt-2 text-lg font-semibold">{prop.title}</p>
                <p className="mt-1 text-sm text-[var(--ink-500)]">Rs {prop.price.toLocaleString()}</p>
                <p className="mt-1 text-sm text-[var(--ink-500)]">{prop.bedrooms} bed • {prop.sqft} sqft</p>
              </div>
            ))
          ) : (
            <p className="text-sm text-[var(--ink-500)]">No properties listed yet.</p>
          )}
        </div>
      </div>

      <div className="glass-panel rounded-3xl p-6">
        <h3 className="text-xl font-semibold">Compliance Documents</h3>
        <p className="mt-1 text-sm text-[var(--ink-500)]">Upload RERA, Land, Plan, and NOC documents for verification.</p>

        <form onSubmit={handleDocumentUpload} className="mt-6 space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="block text-sm font-medium mb-2">Document Type</label>
              <select
                value={docType}
                onChange={(e) => setDocType(e.target.value)}
                className="w-full rounded-2xl border border-[var(--ink-500)]/20 bg-white/70 px-4 py-2"
              >
                <option>RERA</option>
                <option>LAND</option>
                <option>PLAN</option>
                <option>NOC</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Select File</label>
              <input
                type="file"
                name="file"
                required
                className="w-full rounded-2xl border border-[var(--ink-500)]/20 bg-white/70 px-4 py-2"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                disabled={uploadingDoc}
                className="w-full rounded-2xl bg-[var(--ink-950)] text-white font-medium py-2 hover:opacity-90 disabled:opacity-50"
              >
                {uploadingDoc ? "Uploading..." : "Upload"}
              </button>
            </div>
          </div>
        </form>

        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

        <div className="mt-6 space-y-3">
          {documents.length > 0 ? (
            documents.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between rounded-2xl border border-[var(--ink-500)]/20 p-4">
                <div>
                  <p className="font-medium">{doc.type}</p>
                  <p className="text-sm text-[var(--ink-500)]">{doc.fileUrl}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDocStatus(doc.status)}`}>
                  {doc.status}
                </span>
              </div>
            ))
          ) : (
            <p className="text-sm text-[var(--ink-500)]">No documents uploaded yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
