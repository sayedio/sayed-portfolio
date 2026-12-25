"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FiArrowLeft, FiLock } from "react-icons/fi";

export default function DashboardLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("sayedsheikh9@gmail.com");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Sign in failed.");
        setLoading(false);
        return;
      }
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0e16] text-[#e8eaf7] flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0f131d] p-8 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#bd9dff]">
            <FiLock className="text-sm" />
            <span>Admin Access</span>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#a8abb6] hover:text-white transition-colors"
          >
            <FiArrowLeft />
            <span>Back to site</span>
          </Link>
        </div>

        <h1 className="font-headline text-2xl font-bold text-white mb-2">
          Dashboard Sign In
        </h1>
        <p className="text-sm text-[#a8abb6] mb-6">
          Sign in to manage portfolio content stored in Neon PostgreSQL.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="login-email"
              className="block text-xs font-semibold uppercase tracking-wider text-[#a8abb6] mb-1.5"
            >
              Email
            </label>
            <input
              id="login-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#070b14] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#bd9dff]"
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-xs font-semibold uppercase tracking-wider text-[#a8abb6] mb-1.5"
            >
              Password
            </label>
            <input
              id="login-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter dashboard password"
              className="w-full rounded-lg border border-white/10 bg-[#070b14] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#bd9dff]"
            />
          </div>

          {error ? (
            <div
              role="alert"
              className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300"
            >
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-gradient-to-br from-[#bd9dff] to-[#53ddfc] text-[#050811] font-headline font-bold text-sm py-2.5 hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
