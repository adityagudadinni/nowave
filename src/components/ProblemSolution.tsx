import { XCircle, CheckCircle, VolumeX } from "lucide-react";

export default function ProblemSolution() {
  return (
    <section id="how-it-works" className="py-24 relative border-t border-border-warm bg-canvas-alt/65">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sage-tint border border-sage/50 text-sage-text text-xs font-semibold tracking-wider uppercase mb-4">
            <VolumeX className="w-3.5 h-3.5 text-sage-dark" />
            <span>The Silent Service Revolution</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-walnut-deep tracking-tight">
            Hand-Waving in Loud Cafés Loses Orders.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-walnut">
            Whether it&apos;s an ambient microbrewery playlist or a crowded weekend brunch terrace, guests hate shouting or awkwardly waving hands in the air.
          </p>
        </div>

        {/* 2-Column Comparison: The Old Way vs The NoWave Way */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {/* Old Way */}
          <div className="rounded-3xl p-8 bg-white/90 border border-border-warm shadow-warmCard relative">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center text-red-700">
                <XCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-walnut-deep">The Hand-Waving Problem</h3>
                <span className="text-xs font-medium text-red-700">Traditional Table Service</span>
              </div>
            </div>

            <ul className="space-y-4 text-sm text-walnut">
              <li className="flex items-start gap-3">
                <span className="text-red-700 font-bold shrink-0 mt-0.5">•</span>
                <span><strong className="text-walnut-deep">Awkward &amp; Frustrating:</strong> Guests wave in the air, snap fingers, or make awkward eye contact across crowded rooms.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-700 font-bold shrink-0 mt-0.5">•</span>
                <span><strong className="text-walnut-deep">Missed Second Rounds:</strong> 38% of guests give up on ordering a dessert, cocktail, or second brew because waitstaff didn&apos;t look their way.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-700 font-bold shrink-0 mt-0.5">•</span>
                <span><strong className="text-walnut-deep">App Fatigue:</strong> Clunky QR code apps with slow Wi-Fi logins irritate guests and kill casual dining intimacy.</span>
              </li>
            </ul>
          </div>

          {/* NoWave Way — Rich Walnut Brown Feature Card */}
          <div className="rounded-3xl p-8 wood-accent-gradient border border-walnut text-cream relative shadow-warmCard">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-amber-glow/20 border border-amber-glow/50 flex items-center justify-center text-amber-glow">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-cream">The NoWave Standard</h3>
                <span className="text-xs text-cream/80">No Wave. Just Tilt.</span>
              </div>
            </div>

            <ul className="space-y-4 text-sm text-cream/90">
              <li className="flex items-start gap-3">
                <span className="text-amber-glow font-bold shrink-0 mt-0.5">•</span>
                <span><strong className="text-white">One Silent Flip:</strong> Guest naturally inverts the turned wood lamp 180° when ready. No shouting, zero effort.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-amber-glow font-bold shrink-0 mt-0.5">•</span>
                <span><strong className="text-white">Crimson 360° Floor Beacon:</strong> Staff spots the red glow instantly from across the floor, even in deep garden seating.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-amber-glow font-bold shrink-0 mt-0.5">•</span>
                <span><strong className="text-white">Zero Tech Friction:</strong> No Wi-Fi required, no app to install, zero wiring. 100% wireless tactile elegance.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 3-Step "How It Works" Flow */}
        <div className="mt-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-walnut-deep">
              How NoWave Works in 3 Simple Steps
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Step 1 */}
            <div className="glass-panel rounded-2xl p-8 border border-border-warm relative flex flex-col justify-between">
              <div>
                <span className="font-serif text-5xl font-black text-sage/60 block mb-4">
                  01
                </span>
                <h4 className="text-xl font-serif font-bold text-walnut-deep mb-2">
                  Set the Vibe
                </h4>
                <p className="text-sm text-walnut leading-relaxed">
                  Your customized ambient light color shines on every table, featuring your venue&apos;s laser-engraved logo. Elevates evening aesthetics naturally.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border-warm text-xs text-amber-glow-hover font-semibold">
                Default State: Warm Candlelight / Amber
              </div>
            </div>

            {/* Step 2 */}
            <div className="glass-panel rounded-2xl p-8 border border-amber-glow/60 relative flex flex-col justify-between shadow-glowAmber">
              <div>
                <span className="font-serif text-5xl font-black text-amber-glow/80 block mb-4">
                  02
                </span>
                <h4 className="text-xl font-serif font-bold text-walnut-deep mb-2">
                  One Silent 180° Tilt
                </h4>
                <p className="text-sm text-walnut leading-relaxed">
                  When a table wants to place an order, add another round of cocktails, or request the cheque, they flip the lamp upside down.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border-warm text-xs text-nowave-crimson font-bold uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-nowave-crimson animate-ping" />
                <span>Instant Crimson Alert Beacon</span>
              </div>
            </div>

            {/* Step 3 */}
            <div className="glass-panel rounded-2xl p-8 border border-border-warm relative flex flex-col justify-between">
              <div>
                <span className="font-serif text-5xl font-black text-sage/60 block mb-4">
                  03
                </span>
                <h4 className="text-xl font-serif font-bold text-walnut-deep mb-2">
                  Faster Service &amp; Reset
                </h4>
                <p className="text-sm text-walnut leading-relaxed">
                  Waitstaff spots the crimson lamp, attends the guest immediately, and flips the lamp back to restore the warm ambient vibe.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border-warm text-xs text-sage-text font-semibold">
                Result: 15% Faster Table Turnover
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
