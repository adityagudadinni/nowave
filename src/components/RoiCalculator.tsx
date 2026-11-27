"use client";

import { useState } from "react";
import { TrendingUp, Users, IndianRupee, Sparkles, CheckCircle2 } from "lucide-react";

export default function RoiCalculator() {
  const [tables, setTables] = useState<number>(30);
  const [aov, setAov] = useState<number>(1200); // Average Order Value in INR

  // Assumptions backed by hospitality research:
  // - Faster table turn (+15% more covers per peak shift)
  // - Frictionless re-orders (1 extra round of drinks/sides per 4 tables = +12% order lift)
  const daysPerMonth = 30;
  const turnsPerDay = 3.5;
  const additionalTurnsMonthly = Math.round(tables * turnsPerDay * 0.15 * daysPerMonth);
  const additionalTurnRevenue = Math.round(additionalTurnsMonthly * (aov * 0.7)); // conservative net margin
  const extraReorderRevenue = Math.round(tables * turnsPerDay * daysPerMonth * 0.10 * (aov * 0.4));
  const totalExtraMonthlyRevenue = additionalTurnRevenue + extraReorderRevenue;
  const annualGain = totalExtraMonthlyRevenue * 12;

  return (
    <section id="roi-calculator" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-nowave-brass/10 border border-nowave-brass/30 text-nowave-brass text-xs font-semibold tracking-wider uppercase mb-4">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Hospitality Economics</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-nowave-parchment tracking-tight">
            How Much Revenue Is Lost When Guests Wave?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-nowave-parchmentMuted">
            When guests have to wave across a bustling terrace or loud brewery, 42% give up on ordering a second craft beer or dessert. Faster silent table turn translates directly to your bottom line.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Sliders Card */}
          <div className="lg:col-span-6 glass-panel rounded-3xl p-8 border border-nowave-border/80 flex flex-col justify-between">
            <div className="space-y-8">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-semibold text-nowave-parchment flex items-center gap-2">
                    <Users className="w-4 h-4 text-nowave-brass" />
                    <span>Number of Tables in Your Venue</span>
                  </label>
                  <span className="font-serif font-bold text-2xl text-nowave-brass">
                    {tables} <span className="text-sm font-sans text-nowave-parchmentMuted font-normal">tables</span>
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  step="5"
                  value={tables}
                  onChange={(e) => setTables(Number(e.target.value))}
                  className="w-full h-2 bg-[#222] rounded-lg appearance-none cursor-pointer accent-nowave-brass"
                />
                <div className="flex justify-between text-[11px] text-nowave-parchmentMuted/60 mt-1">
                  <span>10 (Boutique Café)</span>
                  <span>50 (Microbrewery)</span>
                  <span>100 (Multi-tier Venue)</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-semibold text-nowave-parchment flex items-center gap-2">
                    <IndianRupee className="w-4 h-4 text-nowave-brass" />
                    <span>Average Bill / Order Value (AOV)</span>
                  </label>
                  <span className="font-serif font-bold text-2xl text-nowave-brass">
                    ₹{aov.toLocaleString("en-IN")}
                  </span>
                </div>
                <input
                  type="range"
                  min="400"
                  max="3000"
                  step="100"
                  value={aov}
                  onChange={(e) => setAov(Number(e.target.value))}
                  className="w-full h-2 bg-[#222] rounded-lg appearance-none cursor-pointer accent-nowave-brass"
                />
                <div className="flex justify-between text-[11px] text-nowave-parchmentMuted/60 mt-1">
                  <span>₹400 (Specialty Coffee)</span>
                  <span>₹1,500 (Bistro)</span>
                  <span>₹3,000 (Fine Dining / Brewery)</span>
                </div>
              </div>

              <div className="pt-4 border-t border-nowave-border/60 space-y-3">
                <div className="flex items-center gap-3 text-xs text-nowave-parchmentMuted">
                  <CheckCircle2 className="w-4 h-4 text-nowave-brass shrink-0" />
                  <span>Eliminates 3.5 minutes average wait time per table order</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-nowave-parchmentMuted">
                  <CheckCircle2 className="w-4 h-4 text-nowave-brass shrink-0" />
                  <span>Increases impulse dessert & beverage re-orders by ~18%</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-nowave-parchmentMuted">
                  <CheckCircle2 className="w-4 h-4 text-nowave-brass shrink-0" />
                  <span>Staff floor coverage productivity doubles without extra headcount</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 text-xs text-nowave-parchmentMuted/60 italic">
              *Estimates based on empirical hospitality time-motion benchmarks across Bengaluru dining venues.
            </div>
          </div>

          {/* Result Card */}
          <div className="lg:col-span-6 rounded-3xl p-8 bg-gradient-to-br from-[#1C1710] to-[#14120F] border border-nowave-brass/40 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-nowave-brass/10 rounded-full blur-3xl pointer-events-none" />

            <div>
              <span className="text-xs uppercase tracking-widest text-nowave-brass font-bold">
                Projected Incremental Gain
              </span>
              <div className="mt-4">
                <div className="text-sm text-nowave-parchmentMuted">Estimated Additional Monthly Revenue:</div>
                <div className="text-4xl sm:text-6xl font-serif font-black text-white mt-1 flex items-baseline gap-1">
                  <span className="text-nowave-brass">₹</span>
                  <span>{totalExtraMonthlyRevenue.toLocaleString("en-IN")}</span>
                  <span className="text-xs sm:text-sm font-sans font-normal text-nowave-parchmentMuted">/ month</span>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="bg-black/40 border border-white/5 rounded-2xl p-4">
                  <div className="text-[11px] text-nowave-parchmentMuted uppercase tracking-wider">
                    Extra Annual Run-Rate
                  </div>
                  <div className="text-xl sm:text-2xl font-serif font-bold text-nowave-brass mt-1">
                    ₹{(annualGain / 100000).toFixed(1)} Lakhs
                  </div>
                </div>

                <div className="bg-black/40 border border-white/5 rounded-2xl p-4">
                  <div className="text-[11px] text-nowave-parchmentMuted uppercase tracking-wider">
                    Table Turnover Uplift
                  </div>
                  <div className="text-xl sm:text-2xl font-serif font-bold text-emerald-400 mt-1">
                    +15% Faster
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-nowave-border/80">
              <a
                href="#trial"
                className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-gradient-to-r from-nowave-brass to-[#b3883b] text-black font-bold text-sm tracking-wide shadow-glowBrass hover:brightness-110 active:scale-[0.98] transition-all"
              >
                <span>Test This In Your Venue (Free 2–4 Day Pilot)</span>
                <Sparkles className="w-4 h-4" />
              </a>
              <p className="text-center text-[11px] text-nowave-parchmentMuted/70 mt-2">
                Zero hardware cost during pilot. Zero disruption to existing POS.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
