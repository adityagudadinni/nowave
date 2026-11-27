import { ArrowUpRight } from "lucide-react";

export const INSTAGRAM_URL = "https://www.instagram.com/no_wave.in/";

export function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" strokeWidth="2.5" />
    </svg>
  );
}

export default function InstagramBanner() {
  return (
    <section className="py-12 relative border-y border-nowave-border/40 bg-gradient-to-r from-[#0F0E0D] via-[#161412] to-[#0F0E0D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 glass-panel rounded-3xl p-6 sm:p-8 border border-nowave-brass/20">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] flex items-center justify-center text-white shadow-lg shrink-0">
              <InstagramIcon className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-nowave-brass font-bold">
                Follow The Hospitality Movement
              </div>
              <h3 className="text-lg sm:text-xl font-serif font-bold text-nowave-parchment">
                See NoWave in action on Bengaluru café tables — Follow @no_wave.in
              </h3>
              <p className="text-xs sm:text-sm text-nowave-parchmentMuted mt-0.5">
                Real customer reactions, live café installations in Indiranagar &amp; Koramangala, and woodcraft reels.
              </p>
            </div>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-sm border border-white/15 transition-all shadow-md group shrink-0"
          >
            <InstagramIcon className="w-4 h-4 text-[#E1306C]" />
            <span>Visit @no_wave.in</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
