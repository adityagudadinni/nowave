"use client";

import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-[#F4E9DA] text-[#230807] antialiased min-h-screen flex items-center justify-center px-4 py-12">
        <main className="max-w-md w-full rounded-3xl p-8 sm:p-10 bg-[#FFFAF4] border border-[#C9B8A3] text-center shadow-xl space-y-6">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#4A4C43] bg-[#ECECE8] border border-[#A5A79B] px-3 py-1 rounded-full inline-block font-semibold">
            Error 500
          </span>
          <h1 className="text-3xl font-serif font-bold text-[#230807]">
            Service Temporarily Unavailable
          </h1>
          <p className="text-sm text-[#5C4A3E] leading-relaxed">
            We encountered an unexpected error. Please reload or return to the NoWave homepage.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => reset()}
              className="flex-1 min-h-[48px] px-5 py-3 rounded-full bg-[#E8D2B5] hover:bg-[#DFC39F] text-[#230807] font-semibold text-sm border border-[#C9B8A3] transition-all"
            >
              Try Again
            </button>
            <Link
              href="/"
              className="inline-flex items-center justify-center flex-1 min-h-[48px] px-5 py-3 rounded-full bg-[#590907] hover:bg-[#420605] text-[#F4E9DA] font-bold text-sm transition-all"
            >
              Return to Homepage
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
