"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Sparkles } from "lucide-react";

interface LampSimulatorProps {
  initialVenueName?: string;
}

export const PRESET_COLORS = [
  { name: "Warm Cream Glow", hex: "#E8D2B5", glow: "rgba(232, 210, 181, 0.75)" },
  { name: "Warm Amber", hex: "#E59A3C", glow: "rgba(229, 154, 60, 0.5)" },
  { name: "Deep Burgundy", hex: "#590907", glow: "rgba(89, 9, 7, 0.55)" },
  { name: "Muted Sage Mist", hex: "#A5A79B", glow: "rgba(165, 167, 155, 0.6)" },
  { name: "Ocean Bistro", hex: "#38BDF8", glow: "rgba(56, 189, 248, 0.45)" },
];

export default function LampSimulator({ initialVenueName = "YOUR CAFÉ LOGO" }: LampSimulatorProps) {
  const [isTilted, setIsTilted] = useState(false);
  const [selectedColor, setSelectedColor] = useState(PRESET_COLORS[0]);
  const [customLogo, setCustomLogo] = useState(initialVenueName);

  const activeGlow = isTilted
    ? "0 0 58px 14px rgba(198, 28, 28, 0.65), inset 0 0 32px rgba(198, 28, 28, 0.45)"
    : `0 0 46px 10px ${selectedColor.glow}, inset 0 0 26px ${selectedColor.glow}`;

  const activeColorHex = isTilted ? "#C61C1C" : selectedColor.hex;

  return (
    <div
      id="interactive-lamp"
      className="relative rounded-3xl glass-panel p-5 sm:p-10 border border-border-editorial shadow-editorialCard overflow-hidden w-full"
    >
      {/* Background editorial ambient glows */}
      <div
        className="absolute -top-32 -left-32 w-80 h-80 rounded-full blur-[100px] pointer-events-none transition-all duration-700"
        style={{
          background: isTilted ? "rgba(89, 9, 7, 0.16)" : "rgba(232, 210, 181, 0.45)",
        }}
      />
      <div className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full blur-[100px] pointer-events-none bg-sage-grey/25" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        {/* Controls Column */}
        <div className="lg:col-span-6 space-y-5 sm:space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage-grey-mist border border-sage-grey text-sage-grey-text text-xs font-semibold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-burgundy" />
            <span>Interactive Tactile Demo</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-burgundy-ink leading-tight">
            See NoWave in Your Venue: <br />
            <span className="text-burgundy">Tilt to Call Staff.</span>
          </h3>

          <p className="text-xs sm:text-sm text-burgundy-ink/90 leading-relaxed">
            By default, NoWave glows in your venue&apos;s custom ambient lighting. When a guest is ready to order or pay, they simply turn the lathe-turned Channapatna wooden lamp upside down. The internal gravity sensor immediately transitions the core into a bright crimson service alert beacon.
          </p>

          {/* Dynamic Café Logo Customizer Input */}
          <div className="space-y-1.5 pt-1">
            <label className="text-xs uppercase tracking-wider text-burgundy-ink font-semibold flex items-center justify-between gap-2">
              <span>Preview Your Café / Pub Logo</span>
              <span className="text-sage-grey-text text-[11px] font-medium">Center Diffuser Engraving</span>
            </label>
            <input
              type="text"
              value={customLogo}
              onChange={(e) => setCustomLogo(e.target.value.toUpperCase())}
              placeholder="e.g. TOIT, THIRD WAVE, BLUE TOKAI"
              maxLength={24}
              className="w-full bg-cream-beige-light border border-border-editorial rounded-xl px-4 py-3 text-base sm:text-sm text-burgundy-ink placeholder-burgundy-caption/60 focus:outline-none focus:border-burgundy focus:ring-1 focus:ring-burgundy transition-all min-h-[48px]"
            />
          </div>

          {/* Color Swatch Picker */}
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-burgundy-ink font-semibold">
              Choose Ambient Vibe Color (Default State)
            </label>
            <div className="flex flex-wrap gap-2">
              {PRESET_COLORS.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => {
                    setSelectedColor(c);
                    if (isTilted) setIsTilted(false);
                  }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-semibold transition-all min-h-[40px] active:scale-95 ${
                    selectedColor.name === c.name
                      ? "border-burgundy bg-burgundy-blush text-burgundy shadow-sm"
                      : "border-border-editorial bg-cream-beige-light text-burgundy-ink hover:border-sage-grey-dark"
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-burgundy-ink/25 shrink-0"
                    style={{ backgroundColor: c.hex }}
                  />
                  <span>{c.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Big Tilt Trigger Button */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => setIsTilted(!isTilted)}
              className={`w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl font-bold text-sm tracking-wide transition-all shadow-lg active:scale-95 min-h-[52px] ${
                isTilted
                  ? "bg-nowave-crimson text-white shadow-glowCrimson animate-pulse"
                  : "bg-burgundy hover:bg-burgundy-hover text-cream-beige-light shadow-glowBurgundy"
              }`}
            >
              <RotateCcw className={`w-5 h-5 transition-transform duration-500 shrink-0 ${isTilted ? "rotate-180" : ""}`} />
              <span className="text-center">
                {isTilted ? "FLIP BACK TO RESET (WAITER ATTENDED)" : "TILT LAMP 180° (CALL WAITER)"}
              </span>
            </button>
          </div>

          {/* Status Bar */}
          <div
            className={`flex items-center gap-2.5 text-xs p-3 rounded-xl border font-medium transition-colors ${
              isTilted
                ? "bg-burgundy-blush border-burgundy/40 text-burgundy"
                : "bg-sage-grey-mist border-sage-grey text-burgundy-ink"
            }`}
          >
            <div
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                isTilted ? "bg-nowave-crimson animate-ping" : "bg-sage-grey-dark"
              }`}
            />
            <span className="leading-snug min-w-0">
              {isTilted
                ? "Floor Alert: 180° Crimson Beacon Active (Staff Silently Notified)"
                : `Normal State: ${selectedColor.name} Ambient Glow`}
            </span>
          </div>
        </div>

        {/* Right Column: Editorial Sage Grey & Cream Lamp Stage */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center min-h-[440px] sm:min-h-[460px] p-4 sm:p-6 relative overflow-hidden rounded-2xl bg-gradient-to-b from-sage-grey-mist via-cream-beige/55 to-sage-grey/30 border border-sage-grey">
          {/* Ambient radial light halo behind lamp */}
          <div
            className="absolute w-72 h-72 rounded-full blur-[65px] pointer-events-none transition-all duration-700"
            style={{
              background: isTilted
                ? "rgba(198, 28, 28, 0.28)"
                : selectedColor.glow,
            }}
          />

          {/* Subtle tabletop reflection & shadow */}
          <div className="absolute bottom-6 w-60 sm:w-72 h-8 sm:h-10 bg-gradient-to-r from-transparent via-burgundy-ink/25 to-transparent blur-lg rounded-full" />

          {/* Lamp Container with Framer Motion 180° Inversion */}
          <motion.div
            animate={{
              rotateZ: isTilted ? 180 : 0,
              y: isTilted ? -12 : 0,
            }}
            transition={{
              type: "spring",
              stiffness: 140,
              damping: 18,
            }}
            className="relative cursor-pointer select-none group w-48 sm:w-56 flex flex-col items-center z-10"
            onClick={() => setIsTilted(!isTilted)}
            title="Click lamp to flip 180°"
          >
            {/* TOP CHANNAPATNA WOOD END CAP */}
            <div className="w-44 sm:w-52 relative flex flex-col items-center filter drop-shadow-[0_8px_16px_rgba(35,8,7,0.28)]">
              <div className="w-36 sm:w-44 h-2 sm:h-2.5 rounded-t-xl bg-gradient-to-r from-[#442817] via-[#85522e] to-[#3a2012] border-t border-[#b47a4c]/30 shadow-inner" />
              <div className="w-40 sm:w-48 h-3 sm:h-3.5 rounded-t-lg bg-gradient-to-r from-[#3e2415] via-[#8d5832] to-[#361e10] border-t border-[#b87c4e]/40 shadow-[inset_0_2px_4px_rgba(255,255,255,0.15)] flex items-center justify-center">
                <div className="w-full h-0.5 bg-[#201007]/80" />
              </div>
              <div className="w-[168px] sm:w-[200px] h-2.5 sm:h-3 bg-gradient-to-r from-[#381f11] via-[#7d4c2a] to-[#30190d] border-y border-[#1e0e06] shadow-[inset_0_1px_3px_rgba(0,0,0,0.5)]" />
              <div className="w-44 sm:w-52 h-8 sm:h-10 bg-gradient-to-r from-[#341b0d] via-[#8f5931] to-[#30180c] relative flex items-center justify-center shadow-[inset_0_2px_4px_rgba(255,255,255,0.12),inset_0_-3px_5px_rgba(0,0,0,0.6)]">
                <div className="absolute inset-0 opacity-20 pointer-events-none bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,#160b05_3px,transparent_4px)]" />
                <span
                  className="font-serif tracking-[0.22em] text-xs sm:text-[15px] font-black uppercase select-none relative z-10"
                  style={{
                    color: "#271207",
                    textShadow: "0 1px 1px rgba(255,220,180,0.35), 0 -1px 1px rgba(0,0,0,0.9)",
                  }}
                >
                  NOWAVE
                </span>
              </div>
              <div className="w-40 sm:w-48 h-2.5 sm:h-3 rounded-b-md bg-gradient-to-r from-[#361d0f] via-[#7a4826] to-[#2c150a] border-t border-[#1a0c05] shadow-[0_4px_8px_rgba(0,0,0,0.35)]" />
              <div className="w-36 sm:w-44 h-1 sm:h-1.5 bg-[#241107] shadow-inner" />
            </div>

            {/* SEAMLESS MILKY-WHITE OPTICAL ACRYLIC CORE CYLINDER */}
            <div
              className="w-36 sm:w-44 h-48 sm:h-60 relative rounded-sm overflow-hidden flex flex-col items-center justify-center transition-all duration-500 border-x border-burgundy-ink/20"
              style={{
                backgroundColor: isTilted ? "#741111" : "#4b3b30",
                boxShadow: activeGlow,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#ffffff]/30 via-[#ffffff]/75 to-[#ffffff]/30 backdrop-blur-sm pointer-events-none" />
              <div
                className="absolute inset-0 opacity-90 transition-all duration-500"
                style={{
                  background: isTilted
                    ? "radial-gradient(ellipse at 50% 65%, #ef4444 0%, #c61c1c 45%, rgba(89,9,7,0.85) 75%, transparent 100%)"
                    : `radial-gradient(ellipse at 50% 65%, ${activeColorHex} 0%, ${selectedColor.hex} 45%, ${selectedColor.glow} 75%, transparent 100%)`,
                }}
              />
              <div className="absolute inset-y-0 left-0 w-3 sm:w-4 bg-gradient-to-r from-black/20 via-white/10 to-transparent pointer-events-none" />
              <div className="absolute inset-y-0 right-0 w-3 sm:w-4 bg-gradient-to-l from-black/20 via-white/10 to-transparent pointer-events-none" />

              {/* Dynamic Engraved Café Logo Diffuser Overlay */}
              <div className="relative z-10 text-center px-2 sm:px-3 py-2 sm:py-3 bg-burgundy-ink/75 backdrop-blur-md rounded-xl border border-cream-beige/30 max-w-[88%] transition-transform duration-500 shadow-lg">
                <p
                  className="font-serif font-black tracking-widest text-[11px] sm:text-sm drop-shadow-md uppercase truncate"
                  style={{
                    color: "#F4E9DA",
                    textShadow: `0 0 10px ${activeColorHex}`,
                  }}
                >
                  {customLogo || "YOUR CAFÉ LOGO"}
                </p>
                <div className="flex items-center justify-center gap-1 mt-1 text-[7px] sm:text-[8px] text-cream-beige/90 tracking-widest uppercase font-medium">
                  <span>TABLE 14</span>
                  <span>•</span>
                  <span>NOWAVE</span>
                </div>
              </div>

              {/* Service Alert Crimson Ribbon */}
              {isTilted && (
                <div className="absolute top-2 sm:top-3 inset-x-2 py-1 bg-nowave-crimson text-white font-black text-[8px] sm:text-[9px] tracking-widest text-center rounded uppercase shadow-md animate-pulse">
                  CRIMSON ALERT ACTIVE
                </div>
              )}
            </div>

            {/* BOTTOM CHANNAPATNA WOOD END CAP */}
            <div className="w-44 sm:w-52 relative flex flex-col items-center filter drop-shadow-[0_12px_20px_rgba(35,8,7,0.35)]">
              <div className="w-36 sm:w-44 h-1 sm:h-1.5 bg-[#241107] shadow-inner" />
              <div className="w-40 sm:w-48 h-2.5 sm:h-3 rounded-t-md bg-gradient-to-r from-[#361d0f] via-[#7a4826] to-[#2c150a] border-b border-[#1a0c05] shadow-[0_-2px_4px_rgba(0,0,0,0.3)]" />
              <div className="w-44 sm:w-52 h-8 sm:h-10 bg-gradient-to-r from-[#341b0d] via-[#8f5931] to-[#30180c] relative flex items-center justify-center shadow-[inset_0_2px_4px_rgba(255,255,255,0.12),inset_0_-3px_5px_rgba(0,0,0,0.6)]">
                <div className="absolute inset-0 opacity-20 pointer-events-none bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,#160b05_3px,transparent_4px)]" />
                <span
                  className="font-serif tracking-[0.22em] text-xs sm:text-[15px] font-black uppercase select-none relative z-10"
                  style={{
                    color: "#271207",
                    textShadow: "0 1px 1px rgba(255,220,180,0.35), 0 -1px 1px rgba(0,0,0,0.9)",
                  }}
                >
                  NOWAVE
                </span>
              </div>
              <div className="w-[168px] sm:w-[200px] h-2.5 sm:h-3 bg-gradient-to-r from-[#381f11] via-[#7d4c2a] to-[#30190d] border-y border-[#1e0e06] shadow-[inset_0_1px_3px_rgba(0,0,0,0.5)]" />
              <div className="w-40 sm:w-48 h-3 sm:h-3.5 rounded-b-lg bg-gradient-to-r from-[#3e2415] via-[#8d5832] to-[#361e10] border-b border-[#180a03] shadow-[0_6px_12px_rgba(0,0,0,0.45)] flex items-center justify-center">
                <div className="w-full h-0.5 bg-[#201007]/80" />
              </div>
              <div className="w-36 sm:w-44 h-1.5 sm:h-2 rounded-b-xl bg-gradient-to-r from-[#2c160b] via-[#4d2a15] to-[#241107] border-b border-black" />
            </div>
          </motion.div>

          {/* Interactive Hint */}
          <div className="mt-6 sm:mt-8 text-center relative z-10">
            <span className="text-[11px] sm:text-xs text-burgundy-ink bg-cream-beige-light/95 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full border border-border-editorial inline-flex items-center gap-2 shadow-sm font-medium">
              <RotateCcw className="w-3.5 h-3.5 text-burgundy shrink-0" />
              <span>Tap the wooden lamp or click button to flip 180°</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
