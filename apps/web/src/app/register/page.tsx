"use client";

import { useState } from "react";
import { SectionHeader } from "@/components/SectionHeader";

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");
  const [message, setMessage] = useState("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage("Creating account...");

    try {
      const res = await fetch(`${baseUrl}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role })
      });

      if (!res.ok) {
        setMessage("Unable to register");
        return;
      }

      setMessage("Account created. You can sign in now.");
      setName("");
      setEmail("");
      setPassword("");
    } catch (err) {
      setMessage("Unable to reach API");
    }
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Get started"
        title="Create a PropSense account"
        subtitle="Join as a user or builder to unlock the analytics dashboard."
      />
      <form onSubmit={handleSubmit} className="glass-panel rounded-3xl p-6 space-y-4 max-w-xl">
        <label className="block text-sm text-[var(--ink-500)]">
          Name
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-[var(--ink-500)]/20 bg-white/70 px-4 py-2"
            required
          />
        </label>
        <label className="block text-sm text-[var(--ink-500)]">
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-[var(--ink-500)]/20 bg-white/70 px-4 py-2"
            required
          />
        </label>
        <label className="block text-sm text-[var(--ink-500)]">
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-[var(--ink-500)]/20 bg-white/70 px-4 py-2"
            required
          />
        </label>
        <label className="block text-sm text-[var(--ink-500)]">
          Role
          <select
            value={role}
            onChange={(event) => setRole(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-[var(--ink-500)]/20 bg-white/70 px-4 py-2"
          >
            <option value="USER">User</option>
            <option value="BUILDER">Builder</option>
          </select>
        </label>
        <button type="submit" className="rounded-full bg-[var(--ink-950)] px-6 py-3 text-sm font-semibold text-white">
          Register
        </button>
        {message ? <p className="text-sm text-[var(--ink-500)]">{message}</p> : null}
      </form>
    </div>
  );
}
