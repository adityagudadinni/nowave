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
    <main className="min-h-screen bg-cream-beige-light text-burgundy-ink flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute w-[420px] h-[420px] bg-cream-beige/70 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-md w-full glass-panel rounded-3xl p-8 sm:p-10 border border-border-editorial text-center relative z-10 shadow-editorialCard space-y-6">
        <div className="w-16 h-16 mx-auto rounded-full bg-burgundy-blush border border-burgundy/40 flex items-center justify-center text-burgundy">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-sage-grey-text bg-sage-grey-mist border border-sage-grey px-3 py-1 rounded-full inline-block font-semibold">
            Error 500
          </span>
          <h1 className="text-3xl font-serif font-bold text-burgundy-ink">
            Something Went Wrong
          </h1>
          <p className="text-sm text-burgundy-ink/90 leading-relaxed">
            An unexpected server error occurred while loading this page. Please try again or return to the homepage.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-2 flex-1 min-h-[48px] px-5 py-3 rounded-full bg-cream-beige hover:bg-cream-beige-elevated text-burgundy-ink font-semibold text-sm border border-border-editorial transition-all"
          >
            <RefreshCw className="w-4 h-4 text-burgundy" />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 flex-1 min-h-[48px] px-5 py-3 rounded-full bg-burgundy hover:bg-burgundy-hover text-cream-beige-light font-bold text-sm tracking-wide shadow-glowBurgundy transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Homepage</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
