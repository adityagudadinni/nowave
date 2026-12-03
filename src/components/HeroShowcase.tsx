"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, RotateCcw } from "lucide-react";
import { StudioLampRender } from "./StudioLampRender";
import { LUXURY_EASE } from "./MotionReveal";

type DetailId = "wood" | "acrylic" | "alert";

const CRAFT_DETAILS: {
  id: DetailId;
  code: string;
  shortTitle: string;
  title: string;
  caption: string;
  cropClass: string;
}[] = [
  {
    id: "wood",
    code: "01",
    shortTitle: "Wood Cap",
    title: "Channapatna Turned Wood Cap",
    caption: "Solid lathe-turned walnut with recessed branding",
    cropClass: "object-cover object-[24%_18%] scale-125",
  },
  {
    id: "acrylic",
    code: "02",
    shortTitle: "Frosted Core",
    title: "Milky-White Diffused Acrylic",
    caption: "Warm optical diffusion, zero glare",
    cropClass: "object-cover object-[26%_52%] scale-125",
  },
  {
    id: "alert",
    code: "03",
    shortTitle: "180° Alert",
    title: "180° Instant Crimson Alert",
    caption: "Silent gravity-tilt service signal",
    cropClass: "object-cover object-[74%_50%] scale-125",
  },
];

export default function HeroShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [isAlertPreview, setIsAlertPreview] = useState(false);
  const [activeDetail, setActiveDetail] = useState<DetailId>("acrylic");
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia) {
      setCanHover(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
    }
  }, []);

  // Scroll-linked parallax for oversized background watermark & diagonal slash
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const watermarkX = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const slashY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  // Cursor 2.5D perspective tracking for floating center lamp
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 140,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [8, -8]), {
    stiffness: 140,
    damping: 22,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== "mouse" || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleDetailSelect = (id: DetailId) => {
    setActiveDetail(id);
    if (id === "alert") {
      setIsAlertPreview(true);
    } else if (id === "acrylic") {
      setIsAlertPreview(false);
    }
  };

  const enterTransition = (delay: number) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration: 0.65, delay, ease: LUXURY_EASE };

  return (
    <section
      ref={sectionRef}
      className="relative pt-24 pb-14 sm:pt-32 sm:pb-24 overflow-x-clip overflow-y-hidden bg-gradient-to-br from-cream-beige-light via-cream-beige/70 to-sage-grey-mist"
    >
      {/* Editorial Split Surface Accent (Muted Sage Grey right backdrop) */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 w-full lg:w-[46%] bg-sage-grey/25 pointer-events-none"
      />

      {/* Giant Oversized Outlined Watermark (Layer Z-0: behind slash & lamp) */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { x: watermarkX }}
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center items-center z-0 overflow-hidden"
      >
        <span
          className="font-serif font-black uppercase tracking-[0.08em] text-[24vw] sm:text-[18vw] lg:text-[15vw] leading-none whitespace-nowrap"
          style={{
            color: "transparent",
            WebkitTextStroke: "1.5px rgba(89, 9, 7, 0.16)",
          }}
        >
          NOWAVE
        </span>
      </motion.div>

      {/* Bold Deep Burgundy Diagonal Architectural Slash (Layer Z-10: over watermark, behind lamp) */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: slashY }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] sm:w-[95%] lg:w-[68%] h-44 sm:h-64 lg:h-72 -rotate-[18deg] bg-burgundy shadow-[0_30px_70px_-20px_rgba(35,8,7,0.45)] z-10 opacity-95"
      >
        <div className="absolute inset-x-0 top-3 h-px bg-cream-beige/25" />
        <div className="absolute inset-x-0 bottom-3 h-px bg-cream-beige/25" />
      </motion.div>

      {/* Main 3-Column Editorial Flagship Grid (Layer Z-20) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center min-h-[520px] sm:min-h-[600px]">
          {/* LEFT EDITORIAL COLUMN */}
          <div className="lg:col-span-4 space-y-4 sm:space-y-6 text-center lg:text-left">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={enterTransition(0)}
              className="inline-flex items-center gap-3 justify-center lg:justify-start"
            >
              <span className="h-px w-8 bg-burgundy hidden sm:inline-block" />
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] sm:tracking-[0.22em] text-burgundy font-bold bg-cream-beige-light/90 px-3 py-1 rounded-full border border-border-editorial">
                Cordless Hospitality / Bengaluru
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={enterTransition(0.08)}
              className="font-serif font-black uppercase tracking-tight leading-[0.94] text-4xl sm:text-6xl lg:text-7xl"
            >
              <span className="block text-burgundy">NO WAVE</span>
              <span className="block text-burgundy-ink italic font-semibold mt-1">
                JUST TILT.
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={enterTransition(0.16)}
              className="text-xs sm:text-sm font-mono uppercase tracking-[0.14em] sm:tracking-[0.16em] text-burgundy-ink/90 leading-relaxed max-w-[280px] sm:max-w-xs mx-auto lg:mx-0 bg-cream-beige-light/85 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none px-4 py-2.5 lg:p-0 rounded-xl border border-border-editorial/60 lg:border-0"
            >
              Zero Shouting.
              <br />
              Instant Service.
              <br />
              Built for Modern Cafes.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={enterTransition(0.24)}
              className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center lg:items-start gap-3 pt-1 max-w-xs sm:max-w-none mx-auto lg:mx-0"
            >
              <motion.a
                href="#trial"
                whileHover={canHover && !prefersReducedMotion ? { scale: 1.02, y: -2 } : undefined}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
                className="group w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-burgundy [@media(hover:hover)]:hover:bg-burgundy-hover text-cream-beige font-bold text-xs uppercase tracking-[0.16em] shadow-glowBurgundy [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:shadow-lg transition-all duration-300"
              >
                <span>Book Free Trial</span>
                <ArrowRight className="w-4 h-4 [@media(hover:hover)]:group-hover:translate-x-1 transition-transform duration-300" />
              </motion.a>

              <a
                href="#how-it-works"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-cream-beige-light/90 [@media(hover:hover)]:hover:bg-white text-burgundy-ink font-semibold text-xs uppercase tracking-[0.14em] border border-border-editorial [@media(hover:hover)]:hover:border-[#590907]/40 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:shadow-md transition-all duration-300"
              >
                <span>How It Works</span>
              </a>
            </motion.div>
          </div>

          {/* CENTER 2.5D FLOATING LAMP STAGE */}
          <motion.div
            ref={stageRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={enterTransition(0.14)}
            style={{ perspective: 1100 }}
            className="lg:col-span-5 group/stage w-full max-w-[240px] sm:max-w-[320px] lg:max-w-none mx-auto my-6 lg:my-0 flex flex-col items-center justify-center relative py-6 sm:py-10"
          >
            {/* Soft warm radial glow behind lamp that intensifies on desktop hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full blur-[65px] opacity-60 [@media(hover:hover)]:group-hover/stage:opacity-100 [@media(hover:hover)]:group-hover/stage:scale-110 transition-all duration-500"
              style={{
                background: isAlertPreview
                  ? "rgba(220, 38, 38, 0.32)"
                  : "rgba(232, 210, 181, 0.85)",
              }}
            />

            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { rotateX, rotateY, transformStyle: "preserve-3d" }
              }
              className="relative flex flex-col items-center"
            >
              {/* Gentle ambient levitation wrapper */}
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [-6, 6, -6] }
                }
                transition={{
                  repeat: Infinity,
                  duration: 5.5,
                  ease: "easeInOut",
                }}
                className="relative z-20"
              >
                <StudioLampRender
                  isTilted={isAlertPreview}
                  ambientColorHex="#E8D2B5"
                  ambientGlowRgba="rgba(232, 210, 181, 0.8)"
                  customLogo="NOWAVE"
                  highlightZone={activeDetail}
                  baseTiltDeg={-17}
                  size="hero"
                  onClick={() => {
                    const next = !isAlertPreview;
                    setIsAlertPreview(next);
                    setActiveDetail(next ? "alert" : "acrylic");
                  }}
                />
              </motion.div>

              {/* Soft realistic 3D drop shadow cast onto background plane */}
              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scaleX: [0.95, 1.05, 0.95], opacity: [0.42, 0.28, 0.42] }
                }
                transition={{
                  repeat: Infinity,
                  duration: 5.5,
                  ease: "easeInOut",
                }}
                className="w-40 sm:w-56 h-7 rounded-full bg-burgundy-ink/40 blur-xl mt-6 pointer-events-none"
              />
            </motion.div>

            {/* Subtle interactive tap toggle pill beneath floating lamp */}
            <button
              type="button"
              onClick={() => {
                const next = !isAlertPreview;
                setIsAlertPreview(next);
                setActiveDetail(next ? "alert" : "acrylic");
              }}
              className="mt-4 inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-cream-beige-light/95 [@media(hover:hover)]:hover:bg-white border border-border-editorial [@media(hover:hover)]:hover:border-[#590907]/40 text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-burgundy-ink shadow-sm [@media(hover:hover)]:hover:shadow-md transition-all duration-300"
            >
              <RotateCcw
                className={`w-3.5 h-3.5 text-burgundy transition-transform duration-500 shrink-0 ${
                  isAlertPreview ? "rotate-180" : ""
                }`}
              />
              <span>
                {isAlertPreview ? "180° Alert Active — Tap to Reset" : "Tap Lamp to Preview 180° Tilt"}
              </span>
            </button>
          </motion.div>

          {/* RIGHT DETAIL COLUMN (Product Craft Thumbnails) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={enterTransition(0.22)}
            className="lg:col-span-3 flex flex-col items-center lg:items-end space-y-3.5 sm:space-y-4 w-full"
          >
            {/* Top micro-copy block */}
            <div className="text-center lg:text-right space-y-1">
              <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-burgundy font-bold">
                Engineered in Bengaluru
              </div>
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-burgundy-ink/85">
                180° Tilt Sensor
              </div>
            </div>

            {/* 3 Crisp Square Detail Cards (3-col horizontal row on mobile, vertical stack on lg) */}
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-2 sm:gap-3 w-full max-w-md lg:max-w-[240px]">
              {CRAFT_DETAILS.map((item) => {
                const selected = activeDetail === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    whileHover={canHover && !prefersReducedMotion ? { y: -4, scale: 1.02 } : undefined}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    onMouseEnter={() => handleDetailSelect(item.id)}
                    onClick={() => handleDetailSelect(item.id)}
                    className={`group text-left rounded-2xl p-1.5 sm:p-2.5 border transition-all duration-300 flex flex-col lg:flex-row items-center gap-2 sm:gap-2.5 min-h-[44px] [@media(hover:hover)]:hover:border-[#590907] [@media(hover:hover)]:hover:shadow-lg ${
                      selected
                        ? "bg-cream-beige-light border-[#590907] shadow-editorialCard"
                        : "bg-cream-beige-light/85 border-border-editorial"
                    }`}
                  >
                    <div className="relative w-full aspect-square lg:w-14 lg:h-14 rounded-xl overflow-hidden shrink-0 border border-border-editorial bg-burgundy-ink">
                      <Image
                        src="/model-demo.jpg"
                        alt={item.title}
                        width={160}
                        height={160}
                        className={`w-full h-full ${item.cropClass} [@media(hover:hover)]:group-hover:scale-[1.32] transition-transform duration-500`}
                      />
                      <span className="absolute top-1 left-1 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-burgundy-ink/80 text-cream-beige-light">
                        {item.code}
                      </span>
                    </div>

                    <div className="min-w-0 text-center lg:text-left px-0.5">
                      <div className="text-[10px] font-serif font-bold text-burgundy-ink leading-tight sm:hidden">
                        {item.shortTitle}
                      </div>
                      <div className="text-[11px] font-serif font-bold text-burgundy-ink leading-snug hidden sm:block">
                        {item.title}
                      </div>
                      <div className="text-[10px] text-burgundy-caption leading-tight mt-0.5 hidden lg:block">
                        {item.caption}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Bottom editorial caption */}
            <div className="flex items-center gap-2.5 pt-1 text-[10px] font-mono uppercase tracking-[0.2em] text-burgundy-ink/85">
              <span className="h-px w-6 bg-burgundy/50 hidden lg:inline-block" />
              <span>Details That Make a Difference</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
