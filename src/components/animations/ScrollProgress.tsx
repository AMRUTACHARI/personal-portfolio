"use client";

import React from "react";
import { motion, useScroll, useSpring } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[3px] bg-transparent"
    >
      <svg className="h-full w-full overflow-visible" preserveAspectRatio="none">
        <motion.line
          x1="0%"
          y1="1.5"
          x2="100%"
          y2="1.5"
          stroke="var(--accent-orange)"
          strokeWidth="3"
          style={{ pathLength: scaleX }}
        />
      </svg>
    </div>
  );
}
