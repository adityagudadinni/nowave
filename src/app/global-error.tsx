"use client";

import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0A0A0A] text-[#FAF7F2] antialiased min-h-screen flex items-center justify-center px-4 py-12">
        <main className="max-w-md w-full rounded-3xl p-8 sm:p-10 bg-[#141414] border border-[#C59B43]/30 text-center shadow-2xl space-y-6">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#C59B43] block">
            Error 500
          </span>
          <h1 className="text-3xl font-serif font-bold text-white">
            Service Temporarily Unavailable
          </h1>
          <p className="text-sm text-[#C8C4BC] leading-relaxed">
            We encountered an unexpected error. Please reload or return to the NoWave homepage.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => reset()}
              className="flex-1 min-h-[48px] px-5 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-sm border border-white/15 transition-all"
            >
              Try Again
            </button>
            <Link
              href="/"
              className="inline-flex items-center justify-center flex-1 min-h-[48px] px-5 py-3 rounded-full bg-[#C59B43] hover:bg-[#D8AD55] text-black font-bold text-sm transition-all"
            >
              Return to Homepage
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
