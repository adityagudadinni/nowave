"use client";

import { motion, useReducedMotion } from "framer-motion";

interface StudioLampRenderProps {
  isTilted: boolean;
  ambientColorHex?: string;
  ambientGlowRgba?: string;
  customLogo?: string;
  highlightZone?: "wood" | "acrylic" | "alert" | null;
  baseTiltDeg?: number;
  size?: "hero" | "simulator";
  onClick?: () => void;
}

/**
 * Crisp editorial studio lamp render matching the real lathe-turned Channapatna
 * walnut NoWave hardware silhouette (`model-demo.jpg`) with frosted acrylic light diffusion.
 */
export function StudioLampRender({
  isTilted,
  ambientColorHex = "#E8D2B5",
  ambientGlowRgba = "rgba(232, 210, 181, 0.72)",
  customLogo = "NOWAVE",
  highlightZone = null,
  baseTiltDeg = 0,
  size = "simulator",
  onClick,
}: StudioLampRenderProps) {
  const prefersReducedMotion = useReducedMotion();
  const activeHex = isTilted ? "#DC2626" : ambientColorHex;
  const activeGlow = isTilted
    ? "0 0 58px 14px rgba(220, 38, 38, 0.55), inset 0 0 34px rgba(255, 110, 110, 0.45)"
    : `0 0 46px 10px ${ambientGlowRgba}, inset 0 0 28px ${ambientGlowRgba}`;

  const targetRotation = baseTiltDeg + (isTilted ? 180 : 0);
  const isHero = size === "hero";

  return (
    <motion.div
      animate={{
        rotateZ: targetRotation,
        y: isTilted && baseTiltDeg === 0 ? -10 : 0,
      }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 120, damping: 18, mass: 0.9 }
      }
      onClick={onClick}
      className={`relative select-none flex flex-col items-center ${
        onClick ? "cursor-pointer" : ""
      } ${isHero ? "w-44 sm:w-56" : "w-48 sm:w-56"}`}
    >
      {/* TOP LATHE-TURNED CHANNAPATNA WOOD CAP */}
      <div
        className={`w-full relative flex flex-col items-center transition-all duration-300 ${
          highlightZone === "wood"
            ? "drop-shadow-[0_0_16px_rgba(89,9,7,0.45)] scale-[1.02]"
            : "drop-shadow-[0_10px_18px_rgba(35,8,7,0.32)]"
        }`}
      >
        <div className="w-[82%] h-2 sm:h-2.5 rounded-t-xl bg-gradient-to-r from-[#3D2212] via-[#87532F] to-[#341C0E] border-t border-[#C48B5A]/40 shadow-inner" />
        <div className="w-[92%] h-3 sm:h-3.5 rounded-t-lg bg-gradient-to-r from-[#381E10] via-[#905B35] to-[#2F180B] border-t border-[#C48B5A]/45 shadow-[inset_0_2px_4px_rgba(255,255,255,0.18)] flex items-center justify-center">
          <div className="w-full h-[2px] bg-[#1F0F07]/85" />
        </div>
        <div className="w-[96%] h-2.5 sm:h-3 bg-gradient-to-r from-[#321A0D] via-[#7E4D2B] to-[#2B150A] border-y border-[#1B0D06] shadow-[inset_0_1px_3px_rgba(0,0,0,0.55)]" />
        <div className="w-full h-9 sm:h-11 bg-gradient-to-r from-[#2E170B] via-[#8B5631] via-[#9B6239] to-[#2B150A] relative flex items-center justify-center rounded-[3px] shadow-[inset_0_2px_5px_rgba(255,255,255,0.14),inset_0_-3px_6px_rgba(0,0,0,0.65)]">
          <div className="absolute inset-0 opacity-20 pointer-events-none bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,#160b05_3px,transparent_4px)]" />
          <span
            className="font-serif tracking-[0.22em] text-xs sm:text-[15px] font-black uppercase select-none relative z-10"
            style={{
              color: "#221006",
              textShadow: "0 1px 1px rgba(255,220,180,0.38), 0 -1px 1px rgba(0,0,0,0.92)",
            }}
          >
            NOWAVE
          </span>
        </div>
        <div className="w-[92%] h-2.5 sm:h-3 rounded-b-md bg-gradient-to-r from-[#331B0E] via-[#7A4927] to-[#291409] border-t border-[#1A0C05] shadow-[0_4px_8px_rgba(0,0,0,0.35)]" />
        <div className="w-[82%] h-1 sm:h-1.5 bg-[#221007] shadow-inner" />
      </div>

      {/* CENTRAL TRANSLUCENT MILKY-WHITE FROSTED ACRYLIC CORE */}
      <div
        className={`w-[80%] ${
          isHero ? "h-44 sm:h-56" : "h-48 sm:h-60"
        } relative rounded-sm overflow-hidden flex flex-col items-center justify-center transition-all duration-500 border-x border-burgundy-ink/15 ${
          highlightZone === "acrylic" || highlightZone === "alert"
            ? "ring-2 ring-burgundy/40"
            : ""
        }`}
        style={{
          backgroundColor: isTilted ? "#7B1414" : "#E9D9C3",
          boxShadow: activeGlow,
        }}
      >
        {/* Frosted matte milky-white diffuser veil */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFFDF9]/45 via-[#FFFDF9]/78 to-[#FFFDF9]/45 backdrop-blur-sm pointer-events-none" />

        {/* Bottom-up warm LED / Crimson internal diffusion gradient matching model-demo.jpg */}
        <div
          className="absolute inset-0 opacity-95 transition-all duration-500"
          style={{
            background: isTilted
              ? "radial-gradient(ellipse at 50% 25%, #ff5252 0%, #dc2626 42%, rgba(153,27,27,0.85) 78%, rgba(127,29,29,0.92) 100%)"
              : `radial-gradient(ellipse at 50% 78%, #FFF7E8 0%, ${activeHex} 38%, ${ambientGlowRgba} 76%, rgba(244,233,218,0.65) 100%)`,
          }}
        />

        {/* Cylindrical edge shading for 3D depth */}
        <div className="absolute inset-y-0 left-0 w-3 sm:w-4 bg-gradient-to-r from-black/18 via-white/15 to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-3 sm:w-4 bg-gradient-to-l from-black/18 via-white/15 to-transparent pointer-events-none" />

        {/* Engraved Venue Logo Diffuser Overlay */}
        {customLogo && (
          <div
            className={`relative z-10 text-center px-2.5 sm:px-3 py-1.5 sm:py-2.5 rounded-xl border max-w-[86%] transition-all duration-500 ${
              isTilted
                ? "bg-burgundy-ink/75 border-cream-beige/30 shadow-md"
                : "bg-cream-beige-light/70 border-burgundy-ink/15 shadow-sm backdrop-blur-md"
            }`}
          >
            <p
              className={`font-serif font-bold tracking-widest text-[10px] sm:text-xs uppercase truncate ${
                isTilted ? "text-cream-beige-light" : "text-burgundy-ink"
              }`}
            >
              {customLogo}
            </p>
            <div
              className={`flex items-center justify-center gap-1 mt-0.5 text-[7px] sm:text-[8px] tracking-widest uppercase font-semibold ${
                isTilted ? "text-cream-beige/85" : "text-burgundy"
              }`}
            >
              <span>TABLE 14</span>
              <span>•</span>
              <span>NOWAVE</span>
            </div>
          </div>
        )}

        {/* Service Alert Ribbon when Inverted 180° */}
        {isTilted && (
          <div className="absolute bottom-2.5 sm:bottom-3 inset-x-2 py-1 bg-burgundy text-cream-beige-light font-black text-[8px] sm:text-[9px] tracking-widest text-center rounded uppercase shadow-md rotate-180">
            SERVICE ALERT ACTIVE
          </div>
        )}
      </div>

      {/* BOTTOM LATHE-TURNED CHANNAPATNA WOOD CAP */}
      <div
        className={`w-full relative flex flex-col items-center transition-all duration-300 ${
          highlightZone === "wood"
            ? "drop-shadow-[0_0_16px_rgba(89,9,7,0.45)] scale-[1.02]"
            : "drop-shadow-[0_14px_22px_rgba(35,8,7,0.38)]"
        }`}
      >
        <div className="w-[82%] h-1 sm:h-1.5 bg-[#221007] shadow-inner" />
        <div className="w-[92%] h-2.5 sm:h-3 rounded-t-md bg-gradient-to-r from-[#331B0E] via-[#7A4927] to-[#291409] border-b border-[#1A0C05] shadow-[0_-2px_4px_rgba(0,0,0,0.3)]" />
        <div className="w-full h-9 sm:h-11 bg-gradient-to-r from-[#2E170B] via-[#8B5631] via-[#9B6239] to-[#2B150A] relative flex items-center justify-center rounded-[3px] shadow-[inset_0_2px_5px_rgba(255,255,255,0.14),inset_0_-3px_6px_rgba(0,0,0,0.65)]">
          <div className="absolute inset-0 opacity-20 pointer-events-none bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,#160b05_3px,transparent_4px)]" />
          <span
            className="font-serif tracking-[0.22em] text-xs sm:text-[15px] font-black uppercase select-none relative z-10"
            style={{
              color: "#221006",
              textShadow: "0 1px 1px rgba(255,220,180,0.38), 0 -1px 1px rgba(0,0,0,0.92)",
            }}
          >
            NOWAVE
          </span>
        </div>
        <div className="w-[96%] h-2.5 sm:h-3 bg-gradient-to-r from-[#321A0D] via-[#7E4D2B] to-[#2B150A] border-y border-[#1B0D06] shadow-[inset_0_1px_3px_rgba(0,0,0,0.55)]" />
        <div className="w-[92%] h-3 sm:h-3.5 rounded-b-lg bg-gradient-to-r from-[#381E10] via-[#905B35] to-[#2F180B] border-b border-[#180A03] shadow-[0_6px_12px_rgba(0,0,0,0.45)] flex items-center justify-center">
          <div className="w-full h-[2px] bg-[#1F0F07]/85" />
        </div>
        <div className="w-[82%] h-1.5 sm:h-2 rounded-b-xl bg-gradient-to-r from-[#2B150A] via-[#4E2B16] to-[#221007] border-b border-black/80" />
      </div>
    </motion.div>
  );
}
