"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Lock, Mail, ArrowRight, AlertCircle, ShieldCheck } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials");
        setLoading(false);
        return;
      }

      // Success
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network or server error during authentication");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream-beige-light flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden">
      <div className="absolute w-[500px] h-[500px] bg-cream-beige/70 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[340px] h-[340px] bg-sage-grey/25 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Brand Header with Circular Emblem */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex flex-col items-center gap-3 group mb-2">
            <div className="relative w-16 h-16 rounded-full overflow-hidden shadow-editorialCard border-2 border-burgundy/45 group-hover:scale-105 transition-transform bg-burgundy">
              <Image
                src="/images/nowave-logo.png"
                alt="NoWave Official Emblem"
                width={128}
                height={128}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <span className="font-serif tracking-[0.25em] text-2xl font-bold text-burgundy-ink group-hover:text-burgundy transition-colors">
              NOWAVE
            </span>
          </Link>
          <h1 className="text-xl sm:text-2xl font-serif font-bold text-burgundy-ink">
            Hospitality Leads &amp; Admin Portal
          </h1>
          <p className="text-xs text-burgundy-caption mt-1">
            Access protected venue pilot requests &amp; dispatch pipeline
          </p>
        </div>

        {/* Login Card */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-border-editorial shadow-editorialCard">
          {error && (
            <div className="mb-6 p-3 rounded-xl bg-burgundy-blush border border-burgundy/40 text-burgundy text-xs flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 text-burgundy shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 sm:space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider text-burgundy-ink font-semibold flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-burgundy" />
                <span>Admin Email Address</span>
              </label>
              <input
                type="email"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin@yourdomain.com"
                className="w-full bg-cream-beige-light border border-border-editorial rounded-xl px-4 py-3 min-h-[44px] text-base sm:text-sm text-burgundy-ink placeholder-burgundy-caption/60 focus:border-burgundy focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider text-burgundy-ink font-semibold flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-burgundy" />
                <span>Password</span>
              </label>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-cream-beige-light border border-border-editorial rounded-xl px-4 py-3 min-h-[44px] text-base sm:text-sm text-burgundy-ink placeholder-burgundy-caption/60 focus:border-burgundy focus:outline-none transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-[48px] py-3.5 px-4 rounded-xl bg-burgundy hover:bg-burgundy-hover text-cream-beige-light font-bold text-sm tracking-wide shadow-glowBurgundy active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Sign In to Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-xs text-burgundy-ink hover:text-burgundy transition-colors px-3 py-2 min-h-[40px] inline-flex items-center font-medium"
          >
            ← Back to NoWave Home
          </Link>
        </div>
      </div>
    </div>
  );
}
