import { ArrowUpRight } from "lucide-react";
import { MotionReveal } from "./MotionReveal";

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
    <section className="py-12 relative border-y border-sage-grey bg-sage-grey-mist">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal className="group/banner flex flex-col md:flex-row items-center justify-between gap-6 glass-panel rounded-3xl p-5 sm:p-8 border border-border-editorial transition-all duration-300 [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-[#590907]/40 [@media(hover:hover)]:hover:shadow-[0_14px_30px_-10px_rgba(89,9,7,0.14)]">
          <div className="flex items-start sm:items-center gap-4 w-full md:w-auto">
            <div className="w-12 h-12 rounded-2xl wood-accent-gradient flex items-center justify-center text-cream-beige-light shadow-md shrink-0 border border-burgundy [@media(hover:hover)]:group-hover/banner:scale-110 transition-transform duration-300">
              <InstagramIcon className="w-6 h-6 text-cream-beige" />
            </div>
            <div className="min-w-0">
              <div className="text-xs uppercase tracking-widest text-burgundy font-bold">
                Follow The Hospitality Movement
              </div>
              <h3 className="text-lg sm:text-xl font-serif font-bold text-burgundy-ink">
                See NoWave in action on Bengaluru cafe tables — Follow @no_wave.in
              </h3>
              <p className="text-xs sm:text-sm text-burgundy-caption mt-0.5">
                Real customer reactions, live cafe installations in Indiranagar &amp; Koramangala, and woodcraft reels.
              </p>
            </div>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-burgundy [@media(hover:hover)]:hover:bg-burgundy-hover text-cream-beige-light font-semibold text-sm transition-all duration-300 shadow-glowBurgundy [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:shadow-lg group shrink-0"
          >
            <InstagramIcon className="w-4 h-4 text-cream-beige" />
            <span>Visit @no_wave.in</span>
            <ArrowUpRight className="w-4 h-4 [@media(hover:hover)]:group-hover:translate-x-1 [@media(hover:hover)]:group-hover:-translate-y-0.5 transition-transform duration-300" />
          </a>
        </MotionReveal>
      </div>
    </section>
  );
}
