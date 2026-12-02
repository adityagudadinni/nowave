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
      <body className="bg-[#F7F3EC] text-[#2E1E14] antialiased min-h-screen flex items-center justify-center px-4 py-12">
        <main className="max-w-md w-full rounded-3xl p-8 sm:p-10 bg-[#FFFFFF] border border-[#DDD2C2] text-center shadow-xl space-y-6">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#496335] bg-[#EEF3E8] border border-[#87A96B]/40 px-3 py-1 rounded-full inline-block font-semibold">
            Error 500
          </span>
          <h1 className="text-3xl font-serif font-bold text-[#2E1E14]">
            Service Temporarily Unavailable
          </h1>
          <p className="text-sm text-[#5A3E2B] leading-relaxed">
            We encountered an unexpected error. Please reload or return to the NoWave homepage.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => reset()}
              className="flex-1 min-h-[48px] px-5 py-3 rounded-full bg-[#EFE8DC] hover:bg-[#E5DBCA] text-[#2E1E14] font-semibold text-sm border border-[#DDD2C2] transition-all"
            >
              Try Again
            </button>
            <Link
              href="/"
              className="inline-flex items-center justify-center flex-1 min-h-[48px] px-5 py-3 rounded-full bg-[#D5851F] hover:bg-[#B86F16] text-[#2E1E14] font-bold text-sm transition-all"
            >
              Return to Homepage
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
