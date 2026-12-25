"use client";

import React from "react";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

/**
 * Self-drawing SVG wave connector separating major continuous sections (#home -> #work -> #about -> #contact).
 */
export function SvgSectionDivider({
  label,
  className,
}: {
  label?: string;
  className?: string;
}) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={cn("mx-auto max-w-[1200px] px-4 py-2 sm:px-8", className)}
    >
      <div className="relative flex items-center justify-center">
        <svg
          viewBox="0 0 1200 44"
          fill="none"
          preserveAspectRatio="none"
          className="h-9 w-full overflow-visible"
        >
          <motion.path
            d="M 0 22 C 220 22, 260 6, 420 22 C 580 38, 620 6, 780 22 C 940 38, 980 22, 1200 22"
            stroke="var(--border-subtle)"
            strokeWidth="1.25"
            strokeLinecap="round"
            initial={reducedMotion ? false : { pathLength: 0, opacity: 0.2 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M 520 22 C 580 30, 620 14, 680 22"
            stroke="var(--accent-orange)"
            strokeWidth="2.2"
            strokeLinecap="round"
            initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.circle
            cx="600"
            cy="22"
            r="4"
            fill="var(--bg-primary)"
            stroke="var(--accent-orange)"
            strokeWidth="2"
            initial={reducedMotion ? false : { scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ type: "spring", stiffness: 320, damping: 20, delay: 0.45 }}
          />
        </svg>

        {label && (
          <motion.span
            initial={reducedMotion ? false : { opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -bottom-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-secondary)]"
          >
            {label}
          </motion.span>
        )}
      </div>
    </div>
  );
}
