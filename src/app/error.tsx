"use client";

import Link from "next/link";
import { AlertTriangle, ArrowLeft, RefreshCw } from "lucide-react";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-screen bg-cream text-walnut-deep flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute w-[420px] h-[420px] bg-amber-glow/15 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-md w-full glass-panel rounded-3xl p-8 sm:p-10 border border-border-warm text-center relative z-10 shadow-warmCard space-y-6">
        <div className="w-16 h-16 mx-auto rounded-full bg-red-50 border border-red-200 flex items-center justify-center text-nowave-crimson">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-sage-text bg-sage-tint border border-sage/40 px-3 py-1 rounded-full inline-block font-semibold">
            Error 500
          </span>
          <h1 className="text-3xl font-serif font-bold text-walnut-deep">
            Something Went Wrong
          </h1>
          <p className="text-sm text-walnut leading-relaxed">
            An unexpected server error occurred while loading this page. Please try again or return to the homepage.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-2 flex-1 min-h-[48px] px-5 py-3 rounded-full bg-canvas-alt hover:bg-white text-walnut-deep font-semibold text-sm border border-border-warm transition-all"
          >
            <RefreshCw className="w-4 h-4 text-sage-text" />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 flex-1 min-h-[48px] px-5 py-3 rounded-full bg-amber-glow hover:bg-amber-glow-hover text-walnut-deep font-bold text-sm tracking-wide shadow-glowAmber transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Homepage</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
