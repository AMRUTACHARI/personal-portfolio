"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

const GLYPHS: Record<string, string[]> = {
  "0": ["0110", "1001", "1011", "1101", "1001", "1001", "0110"],
  "1": ["0010", "0110", "0010", "0010", "0010", "0010", "0111"],
  "2": ["0110", "1001", "0001", "0010", "0100", "1000", "1111"],
  "3": ["1110", "0001", "0001", "0110", "0001", "0001", "1110"],
  "4": ["0011", "0101", "1001", "1111", "0001", "0001", "0001"],
  "5": ["1111", "1000", "1000", "1110", "0001", "0001", "1110"],
  "6": ["0111", "1000", "1000", "1110", "1001", "1001", "0110"],
  "7": ["1111", "0001", "0010", "0010", "0100", "0100", "0100"],
  "8": ["0110", "1001", "1001", "0110", "1001", "1001", "0110"],
  "9": ["0110", "1001", "1001", "0111", "0001", "0001", "1110"],
  "%": ["11001", "11010", "00010", "00100", "01000", "01011", "10011"],
};

const ARROW_MAP = ["00100", "00010", "11111", "00010", "00100"];

// Tracks whether the current session has already completed the intro loader.
let hasCompletedSpaIntro = false;
const INTRO_SESSION_KEY = "amrut-intro-seen-v1";

function MiniHandwrittenA({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn("h-full w-full", className)}
    >
      <path
        d="M24.5 10.5 C25.2 20.5 25.8 31 26.2 42"
        stroke="currentColor"
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.5 10.5 C31.5 23.5 39 38.5 46.5 53.5"
        stroke="currentColor"
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.5 36.2 C25.8 33.4 32 30.8 38.2 28.4"
        stroke="currentColor"
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InitialLoader() {
  const pathname = usePathname();
  const reducedMotion = usePrefersReducedMotion();
  const { theme, mounted, toggleTheme } = useTheme();
  const [show, setShow] = useState(() => pathname === "/" && !hasCompletedSpaIntro);
  const [percent, setPercent] = useState(0);

  const targetRef = useRef(12);
  const currentRef = useRef(0);
  const completingRef = useRef(false);
  const touchYRef = useRef<number | null>(null);

  const finishAndExit = useCallback(() => {
    if (completingRef.current) return;
    completingRef.current = true;
    hasCompletedSpaIntro = true;
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    window.setTimeout(() => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      window.scrollTo(0, 0);
      setShow(false);
    }, 340);
  }, []);

  const skipIntroImmediately = useCallback(() => {
    if (completingRef.current) return;
    completingRef.current = true;
    hasCompletedSpaIntro = true;
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    window.scrollTo(0, 0);
    setPercent(100);
    setShow(false);
  }, []);

  const triggerAutoComplete = useCallback(() => {
    targetRef.current = 100;
  }, []);

  useEffect(() => {
    if (!show) return;
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
    } catch {
      seen = false;
    }
    if (reducedMotion || seen) {
      hasCompletedSpaIntro = true;
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      setShow(false);
    }
  }, [reducedMotion, show]);

  useEffect(() => {
    if (!show || reducedMotion) return;

    targetRef.current = 12;
    currentRef.current = 0;
    completingRef.current = false;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    let rafId = 0;
    const loop = () => {
      const diff = targetRef.current - currentRef.current;
      if (Math.abs(diff) > 0.12) {
        currentRef.current += diff * 0.2;
      } else {
        currentRef.current = targetRef.current;
      }

      if (targetRef.current >= 100 && currentRef.current >= 99.2) {
        currentRef.current = 100;
      }

      const rounded = Math.min(100, Math.max(0, Math.round(currentRef.current)));
      setPercent(rounded);

      if (rounded >= 100 && targetRef.current >= 100) {
        finishAndExit();
      } else {
        rafId = window.requestAnimationFrame(loop);
      }
    };
    rafId = window.requestAnimationFrame(loop);

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (completingRef.current) return;
      const step = e.deltaY * 0.22;
      targetRef.current = Math.min(100, Math.max(5, targetRef.current + step));
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        touchYRef.current = e.touches[0].clientY;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      e.preventDefault();
      e.stopPropagation();
      if (completingRef.current || touchYRef.current === null) return;
      const currentY = e.touches[0].clientY;
      const delta = touchYRef.current - currentY;
      touchYRef.current = currentY;
      targetRef.current = Math.min(100, Math.max(5, targetRef.current + delta * 0.48));
    };

    const onTouchEnd = () => {
      touchYRef.current = null;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (completingRef.current) return;
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        targetRef.current = Math.min(100, targetRef.current + 22);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        targetRef.current = Math.max(5, targetRef.current - 15);
      } else if (e.key === "Enter") {
        e.preventDefault();
        targetRef.current = 100;
      } else if (e.key === "Escape") {
        e.preventDefault();
        skipIntroImmediately();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true, capture: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false, capture: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true, capture: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("touchstart", onTouchStart, { capture: true });
      window.removeEventListener("touchmove", onTouchMove, { capture: true });
      window.removeEventListener("touchend", onTouchEnd, { capture: true });
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [show, reducedMotion, finishAndExit, skipIntroImmediately]);

  const formatted = `${String(percent).padStart(3, "0")}%`;
  const pulseCol = Math.floor(percent / 12) % 5;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="status"
          aria-label="Scroll to load Amrut Achari portfolio"
          initial={false}
          exit={{
            y: "-118%",
            transition: { duration: 0.82, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex touch-none flex-col justify-between bg-[var(--bg-primary)] p-6 text-[var(--text-primary)] sm:p-10 md:p-14"
        >
          {/* Subtle Swiss Hairline Grid synchronized with portfolio */}
          <div
            aria-hidden="true"
            className="bg-swiss-grid pointer-events-none absolute inset-0 opacity-35"
            style={{
              maskImage:
                "radial-gradient(ellipse 85% 75% at 50% 50%, black 30%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 85% 75% at 50% 50%, black 30%, transparent 100%)",
            }}
          />

          {/* Top Bar: Brand Status + Small Light/Dark Toggle */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 font-semibold text-[var(--accent-orange)]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-green)] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-green)]" />
                </span>
                <span>Amrut Achari · Studio</span>
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  mounted && theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
                }
                className="inline-flex touch-manipulation items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 text-[10px] font-semibold tracking-[0.1em] text-[var(--text-primary)] transition-all hover:border-[var(--accent-orange)]"
              >
                {mounted && theme === "dark" ? (
                  <>
                    <Sun className="h-3 w-3 text-[var(--accent-orange)]" />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3 w-3" />
                    <span>Dark</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden sm:inline">Frontend &amp; Creative Tech</span>
              <button
                type="button"
                onClick={skipIntroImmediately}
                className="inline-flex touch-manipulation items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)]"
              >
                Skip intro
              </button>
            </div>
          </div>

          {/* Center Matrix Stage: Arrow Left + 'A' Matrix Readout Right */}
          <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1320px] items-end gap-8 md:grid-cols-[1fr_auto] md:gap-16">
            {/* Left Column: Scroll Prompt + Clickable Handwritten 'A' Matrix Arrow */}
            <div className="flex flex-col items-start gap-6 sm:gap-10">
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-orange)]">
                  {percent < 100
                    ? "Scroll To Enter · 0% → 100%"
                    : "Ready — Launching Studio"}
                </span>
                <p className="max-w-[300px] text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  Scroll down (or click the arrow) to charge the interface and open the portfolio.
                </p>
              </div>

              <button
                type="button"
                onClick={triggerAutoComplete}
                aria-label="Skip scroll and enter portfolio"
                className="group touch-manipulation -ml-2 rounded-2xl p-2 transition-transform hover:translate-x-1 focus-visible:outline-none"
              >
                <div
                  aria-hidden="true"
                  className="grid grid-cols-5 gap-1 sm:gap-2"
                >
                  {ARROW_MAP.flatMap((row, r) =>
                    row.split("").map((bit, c) => {
                      const active = bit === "1";
                      const highlighted = active && (c === pulseCol || c === 4);
                      return (
                        <div
                          key={`arrow-${r}-${c}`}
                          className={cn(
                            "flex h-3.5 w-3.5 items-center justify-center transition-all duration-150 sm:h-5 sm:w-5 md:h-6 md:w-6",
                            !active && "opacity-0",
                            active && !highlighted && "text-[var(--text-primary)] opacity-100",
                            highlighted && "scale-110 text-[var(--accent-orange)] opacity-100"
                          )}
                        >
                          {active && <MiniHandwrittenA />}
                        </div>
                      );
                    })
                  )}
                </div>
              </button>
            </div>

            {/* Right Column: 000% - 100% Built From Miniature Handwritten 'A' Marks */}
            <div className="flex flex-col items-start gap-3.5">
              <div
                aria-hidden="true"
                className="flex items-center gap-2 sm:gap-4 md:gap-6"
              >
                {formatted.split("").map((ch, charIdx) => {
                  const map = GLYPHS[ch];
                  const isPercentChar = charIdx === 3;
                  const cols = isPercentChar ? 5 : 4;
                  return (
                    <div
                      key={`char-${charIdx}`}
                      style={{
                        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                      }}
                      className="grid gap-0.5 sm:gap-1.5"
                    >
                      {map.flatMap((row, r) =>
                        row.split("").map((bit, c) => {
                          const on = bit === "1";
                          const isOrange =
                            on &&
                            (isPercentChar || (percent === 100 && charIdx === 0));
                          return (
                            <div
                              key={`c-${charIdx}-${r}-${c}`}
                              className={cn(
                                "flex h-3 w-3 items-center justify-center transition-all duration-150 sm:h-4 sm:w-4 md:h-5 md:w-5 lg:h-6 lg:w-6",
                                on
                                  ? "scale-100 opacity-100"
                                  : "scale-75 text-[var(--text-primary)] opacity-[0.08]",
                                isOrange
                                  ? "text-[var(--accent-orange)]"
                                  : "text-[var(--text-primary)]"
                              )}
                            >
                              <MiniHandwrittenA />
                            </div>
                          );
                        })
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#141819] bg-[var(--accent-orange)] p-0.5 text-[#141819]">
                  <MiniHandwrittenA />
                </span>
                <span>AA • PORTFOLIO</span>
              </div>
            </div>
          </div>

          {/* Bottom Hairline Progress */}
          <div className="relative z-10 flex flex-col gap-2.5">
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
              <div
                className="h-full bg-[var(--accent-orange)] transition-[width] duration-75"
                style={{ width: `${percent}%` }}
              />
            </div>
            <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-secondary)]">
              <span>SCROLL DOWN TO REACH 100%</span>
              <span>{formatted}</span>
            </div>
          </div>

          {/* Bottom SVG Curved Wave Curtain Edge Matching PageTransition */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 96"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -bottom-[95px] left-0 h-[96px] w-full text-[var(--bg-primary)]"
          >
            <path d="M0 0 H1440 V16 Q720 96 0 16 Z" fill="currentColor" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
