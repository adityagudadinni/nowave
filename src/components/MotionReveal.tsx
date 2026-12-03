"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Restrained luxury entrance reveal honoring `prefers-reduced-motion`.
 * Animates GPU-composited properties only (`transform`, `opacity`).
 */
export function MotionReveal({
  children,
  className = "",
  delay = 0,
  yOffset = 14,
}: MotionRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        delay,
        ease: LUXURY_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
