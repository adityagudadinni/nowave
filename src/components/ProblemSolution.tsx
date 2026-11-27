import { XCircle, CheckCircle, VolumeX } from "lucide-react";

export default function ProblemSolution() {
  return (
    <section id="how-it-works" className="py-24 relative border-t border-nowave-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-nowave-brass/10 border border-nowave-brass/30 text-nowave-brass text-xs font-semibold tracking-wider uppercase mb-4">
            <VolumeX className="w-3.5 h-3.5" />
            <span>The Silent Service Revolution</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-nowave-parchment tracking-tight">
            Hand-Waving in Loud Cafés Loses Orders.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-nowave-parchmentMuted">
            Whether it&apos;s an ambient microbrewery playlist or a crowded weekend brunch terrace, guests hate shouting or awkwardly waving hands in the air.
          </p>
        </div>

        {/* 2-Column Comparison: The Old Way vs The NoWave Way */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {/* Old Way */}
          <div className="rounded-3xl p-8 bg-[#140E0E] border border-red-900/30 relative">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
                <XCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-white">The Hand-Waving Problem</h3>
                <span className="text-xs text-red-400/80">Traditional Table Service</span>
              </div>
            </div>

            <ul className="space-y-4 text-sm text-nowave-parchmentMuted">
              <li className="flex items-start gap-3">
                <span className="text-red-400 font-bold shrink-0 mt-0.5">•</span>
                <span><strong>Awkward & Frustrating:</strong> Guests wave in the air, snap fingers, or make awkward eye contact across crowded rooms.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-400 font-bold shrink-0 mt-0.5">•</span>
                <span><strong>Missed Second Rounds:</strong> 38% of guests give up on ordering a dessert, cocktail, or second brew because waitstaff didn&apos;t look their way.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-400 font-bold shrink-0 mt-0.5">•</span>
                <span><strong>App Fatigue:</strong> Clunky QR code apps with slow Wi-Fi logins irritate guests and kill casual dining intimacy.</span>
              </li>
            </ul>
          </div>

          {/* NoWave Way */}
          <div className="rounded-3xl p-8 bg-[#141512] border border-nowave-brass/40 relative shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-nowave-brass/20 border border-nowave-brass/40 flex items-center justify-center text-nowave-brass">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-nowave-brass">The NoWave Standard</h3>
                <span className="text-xs text-nowave-parchmentMuted">No Wave. Just Tilt.</span>
              </div>
            </div>

            <ul className="space-y-4 text-sm text-nowave-parchment">
              <li className="flex items-start gap-3">
                <span className="text-nowave-brass font-bold shrink-0 mt-0.5">•</span>
                <span><strong>One Silent Flip:</strong> Guest naturally inverts the turned wood lamp 180° when ready. No shouting, zero effort.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-nowave-brass font-bold shrink-0 mt-0.5">•</span>
                <span><strong>Crimson 360° Floor Beacon:</strong> Staff spots the red glow instantly from across the floor, even in deep garden seating.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-nowave-brass font-bold shrink-0 mt-0.5">•</span>
                <span><strong>Zero Tech Friction:</strong> No Wi-Fi required, no app to install, zero wiring. 100% wireless tactile elegance.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 3-Step "How It Works" Flow */}
        <div className="mt-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-nowave-parchment">
              How NoWave Works in 3 Simple Steps
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Step 1 */}
            <div className="glass-panel rounded-2xl p-8 border border-nowave-border/80 relative flex flex-col justify-between">
              <div>
                <span className="font-serif text-5xl font-black text-nowave-brass/20 block mb-4">
                  01
                </span>
                <h4 className="text-xl font-serif font-bold text-nowave-parchment mb-2">
                  Set the Vibe
                </h4>
                <p className="text-sm text-nowave-parchmentMuted leading-relaxed">
                  Your customized ambient light color shines on every table, featuring your venue&apos;s laser-engraved logo. Elevates evening aesthetics naturally.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-nowave-border/50 text-xs text-nowave-brass font-medium">
                Default State: Warm Candlelight / Amber
              </div>
            </div>

            {/* Step 2 */}
            <div className="glass-panel rounded-2xl p-8 border border-nowave-brass/40 relative flex flex-col justify-between shadow-glowBrass">
              <div>
                <span className="font-serif text-5xl font-black text-nowave-brass/40 block mb-4">
                  02
                </span>
                <h4 className="text-xl font-serif font-bold text-white mb-2">
                  One Silent 180° Tilt
                </h4>
                <p className="text-sm text-nowave-parchmentMuted leading-relaxed">
                  When a table wants to place an order, add another round of cocktails, or request the cheque, they flip the lamp upside down.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-nowave-border/50 text-xs text-nowave-crimson font-bold uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-nowave-crimson animate-ping" />
                <span>Instant Crimson Alert Beacon</span>
              </div>
            </div>

            {/* Step 3 */}
            <div className="glass-panel rounded-2xl p-8 border border-nowave-border/80 relative flex flex-col justify-between">
              <div>
                <span className="font-serif text-5xl font-black text-nowave-brass/20 block mb-4">
                  03
                </span>
                <h4 className="text-xl font-serif font-bold text-nowave-parchment mb-2">
                  Faster Service & Reset
                </h4>
                <p className="text-sm text-nowave-parchmentMuted leading-relaxed">
                  Waitstaff spots the crimson lamp, attends the guest immediately, and flips the lamp back to restore the warm ambient vibe.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-nowave-border/50 text-xs text-emerald-400 font-medium">
                Result: 15% Faster Table Turnover
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
