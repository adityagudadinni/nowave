"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Lock, Mail, ArrowRight, AlertCircle, ShieldCheck } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("nowave07.in@gmail.com");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/auth", {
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
    } catch {
      setError("Network or server error during authentication");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-nowave-bg flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden">
      <div className="absolute w-[500px] h-[500px] bg-nowave-brass/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Brand Header with Circular Emblem */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex flex-col items-center gap-3 group mb-2">
            <div className="relative w-16 h-16 rounded-full overflow-hidden shadow-2xl border-2 border-nowave-brass/50 group-hover:scale-105 transition-transform bg-[#161412]">
              <Image
                src="/images/nowave-logo.png"
                alt="NoWave Official Emblem"
                width={128}
                height={128}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <span className="font-serif tracking-[0.25em] text-2xl font-bold text-white group-hover:text-nowave-brass transition-colors">
              NOWAVE
            </span>
          </Link>
          <h1 className="text-xl sm:text-2xl font-serif font-bold text-nowave-parchment">
            Hospitality Leads &amp; Admin Portal
          </h1>
          <p className="text-xs text-nowave-parchmentMuted mt-1">
            Access protected venue pilot requests &amp; dispatch pipeline
          </p>
        </div>

        {/* Login Card */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-nowave-brass/30 shadow-2xl">
          {error && (
            <div className="mb-6 p-3 rounded-xl bg-red-950/40 border border-red-500/40 text-red-200 text-xs flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 sm:space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider text-nowave-parchment font-medium flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-nowave-brass" />
                <span>Admin Email Address</span>
              </label>
              <input
                type="email"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="nowave07.in@gmail.com"
                className="w-full bg-[#161616] border border-nowave-border rounded-xl px-4 py-3 text-base sm:text-sm text-nowave-parchment focus:border-nowave-brass focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider text-nowave-parchment font-medium flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-nowave-brass" />
                <span>Password</span>
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-[#161616] border border-nowave-border rounded-xl px-4 py-3 text-base sm:text-sm text-nowave-parchment focus:border-nowave-brass focus:outline-none transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-[48px] py-3.5 px-4 rounded-xl bg-gradient-to-r from-nowave-brass to-[#b3883b] text-black font-bold text-sm tracking-wide shadow-glowBrass hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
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

          <div className="mt-6 pt-5 border-t border-nowave-border/60 text-center">
            <p className="text-[11px] text-nowave-parchmentMuted/80">
              Authorized Admin Account: <br />
              <code className="text-nowave-brass font-mono">nowave07.in@gmail.com</code> /{" "}
              <code className="text-nowave-brass font-mono">NoWave@Bengaluru2026</code>
            </p>
          </div>
        </div>

        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-xs text-nowave-parchmentMuted hover:text-nowave-brass transition-colors py-2 inline-block"
          >
            ← Back to NoWave Home
          </Link>
        </div>
      </div>
    </div>
  );
}
