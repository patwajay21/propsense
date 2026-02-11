"use client";

import { useState } from "react";
import { SectionHeader } from "@/components/SectionHeader";

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage("Signing in...");

    try {
      const res = await fetch(`${baseUrl}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      if (!res.ok) {
        setMessage("Invalid credentials");
        return;
      }

      const data = await res.json();
      localStorage.setItem("propsense_token", data.token);
      localStorage.setItem("user_role", data.user.role);
      
      if (data.user.builderId) {
        localStorage.setItem("builder_id", data.user.builderId);
      }
      
      setMessage("Signed in. Redirecting...");
      
      // Redirect based on role
      if (data.user.role === "ADMIN") {
        window.location.href = "/admin";
      } else if (data.user.role === "BUILDER") {
        window.location.href = "/builder";
      } else {
        window.location.href = "/properties";
      }
    } catch (err) {
      setMessage("Unable to reach API");
    }
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Welcome back"
        title="Sign in to PropSense"
        subtitle="Use your credentials to access saved listings and analytics."
      />
      <form onSubmit={handleSubmit} className="glass-panel rounded-3xl p-6 space-y-4 max-w-xl">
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
        <button type="submit" className="rounded-full bg-[var(--ink-950)] px-6 py-3 text-sm font-semibold text-white">
          Sign in
        </button>
        {message ? <p className="text-sm text-[var(--ink-500)]">{message}</p> : null}
      </form>
    </div>
  );
}
