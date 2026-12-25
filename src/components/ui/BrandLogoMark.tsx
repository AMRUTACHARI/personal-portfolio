"use client";

import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface BrandLogoMarkProps {
  className?: string;
  strokeWidth?: number;
  animate?: boolean;
  replayKey?: number;
}

/**
 * Vector monogram traced directly from Amrut Achari's handwritten "A" emblem.
 * Uses three clean calligraphic paths: tall inner stem, sweeping right leg,
 * and ascending tilted crossbar.
 */
export function BrandLogoMark({
  className,
  strokeWidth = 3.8,
  animate = false,
  replayKey = 0,
}: BrandLogoMarkProps) {
  const paths = [
    { d: "M24.5 10.5 C25.2 20.5 25.8 31 26.2 42", delay: 0, duration: 0.34 },
    { d: "M24.5 10.5 C31.5 23.5 39 38.5 46.5 53.5", delay: 0.14, duration: 0.44 },
    { d: "M19.5 36.2 C25.8 33.4 32 30.8 38.2 28.4", delay: 0.36, duration: 0.26 },
  ];

  return (
    <svg
      key={replayKey}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("select-none", className)}
      aria-hidden="true"
    >
      {paths.map((item, idx) =>
        animate ? (
          <motion.path
            key={idx}
            d={item.d}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              pathLength: { duration: item.duration, delay: item.delay, ease: "easeOut" },
              opacity: { duration: 0.12, delay: item.delay },
            }}
          />
        ) : (
          <path
            key={idx}
            d={item.d}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )
      )}
    </svg>
  );
}
