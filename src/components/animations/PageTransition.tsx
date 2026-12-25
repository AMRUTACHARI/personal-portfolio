"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reducedMotion = usePrefersReducedMotion();
  const isFirstMount = useRef(true);
  const [curtainKey, setCurtainKey] = useState<string | null>(null);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    if (reducedMotion) return;
    setCurtainKey(pathname + "-" + Date.now());
    const t = window.setTimeout(() => setCurtainKey(null), 780);
    return () => window.clearTimeout(t);
  }, [pathname, reducedMotion]);

  if (reducedMotion) {
    return <main className="relative z-10">{children}</main>;
  }

  return (
    <>
      {/* GPU-Accelerated SVG Curved Wave Curtain + Handwritten 'A' Path Transition */}
      <AnimatePresence>
        {curtainKey && (
          <motion.div
            key={curtainKey}
            data-testid="svg-page-curtain"
            aria-hidden="true"
            initial={{ y: "0%" }}
            animate={{ y: "-120%" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            className="pointer-events-none fixed inset-0 z-[85] will-change-transform"
          >
            <div className="relative h-full w-full bg-[var(--bg-secondary)]">
              {/* Centered SVG Handwritten 'A' Signature Flash */}
              <motion.div
                initial={{ opacity: 1, scale: 0.9 }}
                animate={{ opacity: 0, scale: 1.08 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full w-full items-center justify-center text-[var(--accent-orange)]"
              >
                <svg width="72" height="72" viewBox="0 0 64 64" fill="none">
                  <motion.path
                    d="M24.5 10.5 C25.2 20.5 25.8 31 26.2 42"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                  />
                  <motion.path
                    d="M24.5 10.5 C31.5 23.5 39 38.5 46.5 53.5"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.32, delay: 0.08, ease: "easeOut" }}
                  />
                  <motion.path
                    d="M19.5 36.2 C25.8 33.4 32 30.8 38.2 28.4"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.22, delay: 0.16, ease: "easeOut" }}
                  />
                </svg>
              </motion.div>

              {/* Bottom SVG Curved Wave Edge */}
              <svg
                viewBox="0 0 1440 120"
                preserveAspectRatio="none"
                className="absolute -bottom-[118px] left-0 h-[120px] w-full text-[var(--bg-secondary)]"
              >
                <path
                  d="M0 0 H1440 V24 Q720 120 0 24 Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10"
      >
        {children}
      </motion.main>
    </>
  );
}
