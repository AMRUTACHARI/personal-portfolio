"use client";

import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

export function ClipLabel({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <motion.span
      initial={
        reducedMotion
          ? false
          : { clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 0%)", opacity: 0.4 }
      }
      whileInView={{
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
        opacity: 1,
      }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "inline-flex items-center gap-2 rounded-[4px] bg-[var(--text-primary)] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--bg-primary)]",
        className
      )}
    >
      {children}
    </motion.span>
  );
}

/**
 * SVG-level vector hairline divider that draws itself smoothly along an SVG stroke
 * with an accent registration spark as it enters the viewport.
 */
export function HairlineReveal({
  className,
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div aria-hidden="true" className={cn("relative w-full overflow-hidden py-1", className)}>
      <svg
        viewBox="0 0 1200 12"
        fill="none"
        preserveAspectRatio="none"
        className="h-3 w-full"
      >
        <motion.path
          d="M 0 6 L 1200 6"
          stroke="var(--border-subtle)"
          strokeWidth="1"
          initial={reducedMotion ? false : { pathLength: 0, opacity: 0.3 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M 0 6 L 140 6"
          stroke="var(--accent-orange)"
          strokeWidth="1.8"
          strokeLinecap="round"
          initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.75, delay: delay + 0.15, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </div>
  );
}
