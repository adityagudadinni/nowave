import { XCircle, CheckCircle, VolumeX } from "lucide-react";
import { MotionReveal } from "./MotionReveal";

export default function ProblemSolution() {
  return (
    <section id="how-it-works" className="py-16 sm:py-24 relative border-t border-border-editorial bg-cream-beige/75">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <MotionReveal className="text-center max-w-3xl mx-auto mb-12 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sage-grey-mist border border-sage-grey text-sage-grey-text text-xs font-semibold tracking-wider uppercase mb-4">
            <VolumeX className="w-3.5 h-3.5 text-burgundy" />
            <span>The Silent Service Revolution</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-burgundy-ink tracking-tight">
            Hand-Waving in Loud Cafes Loses Orders.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-burgundy-ink/90">
            Whether it&apos;s an ambient microbrewery playlist or a crowded weekend brunch terrace, guests hate shouting or awkwardly waving hands in the air.
          </p>
        </MotionReveal>

        {/* 2-Column Comparison: The Old Way vs The NoWave Way */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-16 sm:mb-24">
          {/* Old Way */}
          <MotionReveal delay={0.05} className="group rounded-3xl p-6 sm:p-8 bg-cream-beige-light/95 border border-border-editorial shadow-editorialCard relative transition-all duration-300 [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-[#590907]/40 [@media(hover:hover)]:hover:shadow-[0_14px_30px_-10px_rgba(89,9,7,0.14)]">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-sage-grey-mist border border-sage-grey flex items-center justify-center text-burgundy [@media(hover:hover)]:group-hover:scale-110 transition-transform duration-300">
                <XCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-burgundy-ink">The Hand-Waving Problem</h3>
                <span className="text-xs font-semibold text-burgundy-caption">Traditional Table Service</span>
              </div>
            </div>

            <ul className="space-y-4 text-sm text-burgundy-ink/90">
              <li className="flex items-start gap-3">
                <span className="text-burgundy font-bold shrink-0 mt-0.5">•</span>
                <span><strong className="text-burgundy-ink">Awkward &amp; Frustrating:</strong> Guests wave in the air, snap fingers, or make awkward eye contact across crowded rooms.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-burgundy font-bold shrink-0 mt-0.5">•</span>
                <span><strong className="text-burgundy-ink">Missed Second Rounds:</strong> 38% of guests give up on ordering a dessert, cocktail, or second brew because waitstaff didn&apos;t look their way.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-burgundy font-bold shrink-0 mt-0.5">•</span>
                <span><strong className="text-burgundy-ink">App Fatigue:</strong> Clunky QR code apps with slow Wi-Fi logins irritate guests and kill casual dining intimacy.</span>
              </li>
            </ul>
          </MotionReveal>

          {/* NoWave Way — Deep Burgundy Feature Card */}
          <MotionReveal delay={0.12} className="group rounded-3xl p-6 sm:p-8 wood-accent-gradient border border-burgundy text-cream-beige-light relative shadow-glowBurgundy transition-all duration-300 [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:shadow-[0_18px_36px_-10px_rgba(89,9,7,0.38)]">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-cream-beige/15 border border-cream-beige/40 flex items-center justify-center text-cream-beige [@media(hover:hover)]:group-hover:scale-110 transition-transform duration-300">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-cream-beige-light">The NoWave Standard</h3>
                <span className="text-xs text-cream-beige/90">No Wave. Just Tilt.</span>
              </div>
            </div>

            <ul className="space-y-4 text-sm text-cream-beige-light/95">
              <li className="flex items-start gap-3">
                <span className="text-cream-beige font-bold shrink-0 mt-0.5">•</span>
                <span><strong className="text-white">One Silent Flip:</strong> Guest naturally inverts the turned wood lamp 180° when ready. No shouting, zero effort.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-cream-beige font-bold shrink-0 mt-0.5">•</span>
                <span><strong className="text-white">Crimson 360° Floor Beacon:</strong> Staff spots the red glow instantly from across the floor, even in deep garden seating.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-cream-beige font-bold shrink-0 mt-0.5">•</span>
                <span><strong className="text-white">Zero Tech Friction:</strong> No Wi-Fi required, no app to install, zero wiring. 100% wireless tactile elegance.</span>
              </li>
            </ul>
          </MotionReveal>
        </div>

        {/* 3-Step "How It Works" Flow */}
        <div className="mt-16">
          <MotionReveal className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-burgundy-ink">
              How NoWave Works in 3 Simple Steps
            </h3>
          </MotionReveal>

          <MotionReveal delay={0.08} className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative">
            {/* Step 1 */}
            <div className="rounded-2xl p-6 sm:p-8 bg-sage-grey-mist/90 border border-sage-grey relative flex flex-col justify-between shadow-editorialCard transition-all duration-300 [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-[#590907]/40 [@media(hover:hover)]:hover:shadow-[0_14px_30px_-10px_rgba(89,9,7,0.14)]">
              <div>
                <span className="font-serif text-5xl font-black text-sage-grey-dark/50 block mb-4">
                  01
                </span>
                <h4 className="text-xl font-serif font-bold text-burgundy-ink mb-2">
                  Set the Vibe
                </h4>
                <p className="text-sm text-burgundy-ink/90 leading-relaxed">
                  Your customized ambient light color shines on every table, featuring your venue&apos;s laser-engraved logo. Elevates evening aesthetics naturally.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-sage-grey/60 text-xs text-sage-grey-text font-semibold">
                Default State: Warm Cream / Amber Glow
              </div>
            </div>

            {/* Step 2 */}
            <div className="rounded-2xl p-6 sm:p-8 bg-cream-beige-light border-2 border-burgundy/65 relative flex flex-col justify-between shadow-glowBurgundy transition-all duration-300 [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-[#590907] [@media(hover:hover)]:hover:shadow-[0_14px_30px_-10px_rgba(89,9,7,0.18)]">
              <div>
                <span className="font-serif text-5xl font-black text-burgundy/80 block mb-4">
                  02
                </span>
                <h4 className="text-xl font-serif font-bold text-burgundy-ink mb-2">
                  One Silent 180° Tilt
                </h4>
                <p className="text-sm text-burgundy-ink/90 leading-relaxed">
                  When a table wants to place an order, add another round of cocktails, or request the cheque, they flip the lamp upside down.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border-editorial text-xs text-burgundy font-bold uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-nowave-crimson animate-ping" />
                <span>Instant Crimson Alert Beacon</span>
              </div>
            </div>

            {/* Step 3 */}
            <div className="rounded-2xl p-6 sm:p-8 bg-sage-grey-mist/90 border border-sage-grey relative flex flex-col justify-between shadow-editorialCard transition-all duration-300 [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-[#590907]/40 [@media(hover:hover)]:hover:shadow-[0_14px_30px_-10px_rgba(89,9,7,0.14)]">
              <div>
                <span className="font-serif text-5xl font-black text-sage-grey-dark/50 block mb-4">
                  03
                </span>
                <h4 className="text-xl font-serif font-bold text-burgundy-ink mb-2">
                  Faster Service &amp; Reset
                </h4>
                <p className="text-sm text-burgundy-ink/90 leading-relaxed">
                  Waitstaff spots the crimson lamp, attends the guest immediately, and flips the lamp back to restore the warm ambient vibe.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-sage-grey/60 text-xs text-burgundy font-semibold">
                Result: 15% Faster Table Turnover
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
