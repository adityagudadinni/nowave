"use client";

import { useState } from "react";
import { TrendingUp, Users, IndianRupee, Sparkles, CheckCircle2 } from "lucide-react";

export default function RoiCalculator() {
  const [tables, setTables] = useState<number>(30);
  const [aov, setAov] = useState<number>(1200); // Average Order Value in INR

  const daysPerMonth = 30;
  const turnsPerDay = 3.5;
  const additionalTurnsMonthly = Math.round(tables * turnsPerDay * 0.15 * daysPerMonth);
  const additionalTurnRevenue = Math.round(additionalTurnsMonthly * (aov * 0.7));
  const extraReorderRevenue = Math.round(tables * turnsPerDay * daysPerMonth * 0.10 * (aov * 0.4));
  const totalExtraMonthlyRevenue = additionalTurnRevenue + extraReorderRevenue;
  const annualGain = totalExtraMonthlyRevenue * 12;

  return (
    <section id="roi-calculator" className="py-20 relative bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sage-tint border border-sage/50 text-sage-text text-xs font-semibold tracking-wider uppercase mb-4">
            <TrendingUp className="w-3.5 h-3.5 text-sage-dark" />
            <span>Hospitality Economics</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-walnut-deep tracking-tight">
            How Much Revenue Is Lost When Guests Wave?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-walnut">
            When guests have to wave across a bustling terrace or loud brewery, 42% give up on ordering a second craft beer or dessert. Faster silent table turn translates directly to your bottom line.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Sliders Card */}
          <div className="lg:col-span-6 glass-panel rounded-3xl p-8 border border-border-warm flex flex-col justify-between">
            <div className="space-y-8">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-semibold text-walnut-deep flex items-center gap-2">
                    <Users className="w-4 h-4 text-sage-dark" />
                    <span>Number of Tables in Your Venue</span>
                  </label>
                  <span className="font-serif font-bold text-2xl text-amber-glow-hover">
                    {tables} <span className="text-sm font-sans text-walnut-muted font-normal">tables</span>
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  step="5"
                  value={tables}
                  onChange={(e) => setTables(Number(e.target.value))}
                  className="w-full h-2 bg-canvas-alt rounded-lg appearance-none cursor-pointer accent-amber-glow"
                />
                <div className="flex justify-between text-[11px] text-walnut-muted mt-1">
                  <span>10 (Boutique Café)</span>
                  <span>50 (Microbrewery)</span>
                  <span>100 (Multi-tier Venue)</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-semibold text-walnut-deep flex items-center gap-2">
                    <IndianRupee className="w-4 h-4 text-sage-dark" />
                    <span>Average Bill / Order Value (AOV)</span>
                  </label>
                  <span className="font-serif font-bold text-2xl text-amber-glow-hover">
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
                  className="w-full h-2 bg-canvas-alt rounded-lg appearance-none cursor-pointer accent-amber-glow"
                />
                <div className="flex justify-between text-[11px] text-walnut-muted mt-1">
                  <span>₹400 (Specialty Coffee)</span>
                  <span>₹1,500 (Bistro)</span>
                  <span>₹3,000 (Fine Dining / Brewery)</span>
                </div>
              </div>

              <div className="pt-4 border-t border-border-warm space-y-3">
                <div className="flex items-center gap-3 text-xs text-walnut">
                  <CheckCircle2 className="w-4 h-4 text-sage-dark shrink-0" />
                  <span>Eliminates 3.5 minutes average wait time per table order</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-walnut">
                  <CheckCircle2 className="w-4 h-4 text-sage-dark shrink-0" />
                  <span>Increases impulse dessert &amp; beverage re-orders by ~18%</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-walnut">
                  <CheckCircle2 className="w-4 h-4 text-sage-dark shrink-0" />
                  <span>Staff floor coverage productivity doubles without extra headcount</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 text-xs text-walnut-muted italic">
              *Estimates based on empirical hospitality time-motion benchmarks across Bengaluru dining venues.
            </div>
          </div>

          {/* Result Card */}
          <div className="lg:col-span-6 rounded-3xl p-8 wood-accent-gradient border border-walnut text-cream flex flex-col justify-between shadow-warmCard relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-glow/15 rounded-full blur-3xl pointer-events-none" />

            <div>
              <span className="text-xs uppercase tracking-widest text-amber-glow font-bold">
                Projected Incremental Gain
              </span>
              <div className="mt-4">
                <div className="text-sm text-cream/80">Estimated Additional Monthly Revenue:</div>
                <div className="text-4xl sm:text-6xl font-serif font-black text-white mt-1 flex items-baseline gap-1">
                  <span className="text-amber-glow">₹</span>
                  <span>{totalExtraMonthlyRevenue.toLocaleString("en-IN")}</span>
                  <span className="text-xs sm:text-sm font-sans font-normal text-cream/75">/ month</span>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="bg-walnut-deep/60 border border-cream/15 rounded-2xl p-4">
                  <div className="text-[11px] text-cream/75 uppercase tracking-wider">
                    Extra Annual Run-Rate
                  </div>
                  <div className="text-xl sm:text-2xl font-serif font-bold text-amber-glow mt-1">
                    ₹{(annualGain / 100000).toFixed(1)} Lakhs
                  </div>
                </div>

                <div className="bg-walnut-deep/60 border border-cream/15 rounded-2xl p-4">
                  <div className="text-[11px] text-cream/75 uppercase tracking-wider">
                    Table Turnover Uplift
                  </div>
                  <div className="text-xl sm:text-2xl font-serif font-bold text-sage mt-1">
                    +15% Faster
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-cream/15">
              <a
                href="#trial"
                className="w-full min-h-[48px] flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-amber-glow hover:bg-amber-glow-hover text-walnut-deep font-bold text-sm tracking-wide shadow-glowAmber active:scale-[0.98] transition-all"
              >
                <span>Test This In Your Venue (Free 2–4 Day Pilot)</span>
                <Sparkles className="w-4 h-4" />
              </a>
              <p className="text-center text-[11px] text-cream/75 mt-2">
                Zero hardware cost during pilot. Zero disruption to existing POS.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
