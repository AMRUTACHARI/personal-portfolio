"use client";

import React, { useEffect, useRef } from "react";
import { marqueeSkills } from "@/data/skills";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

export function SkillsMarquee() {
  const reducedMotion = usePrefersReducedMotion();
  const track1Ref = useRef<HTMLDivElement | null>(null);
  const track2Ref = useRef<HTMLDivElement | null>(null);

  // Subtle scroll velocity modulation
  useEffect(() => {
    if (reducedMotion) return;
    let lastY = window.scrollY;
    let rafId = 0;
    let velocity = 0;

    const onScroll = () => {
      const curr = window.scrollY;
      velocity = Math.min(18, Math.abs(curr - lastY) * 0.25);
      lastY = curr;
    };

    const tick = () => {
      velocity *= 0.9;
      if (track1Ref.current) {
        track1Ref.current.style.transform = `translate3d(${-velocity}px, 0, 0)`;
      }
      if (track2Ref.current) {
        track2Ref.current.style.transform = `translate3d(${velocity}px, 0, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const firstRow = marqueeSkills.slice(0, 8);
  const secondRow = marqueeSkills.slice(8);

  return (
    <section
      aria-label="Technical Skills"
      className="relative overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 py-10 backdrop-blur-[2px] sm:py-14"
    >
      {/* Smooth edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--bg-secondary)] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--bg-secondary)] to-transparent sm:w-28"
      />

      <div className="marquee-group flex flex-col gap-5 sm:gap-6">
        {/* Track 1: Leftward */}
        <div ref={track1Ref} className="flex overflow-hidden">
          <div className="animate-marquee-left flex shrink-0 items-center gap-6 pr-6 sm:gap-10 sm:pr-10">
            {[...firstRow, ...firstRow].map((skill, idx) => (
              <div key={`r1-${skill.name}-${idx}`} className="flex items-center gap-6 sm:gap-10">
                <span className="font-editorial text-2xl font-medium tracking-tight text-[var(--text-primary)] transition-colors hover:text-[var(--accent-orange)] sm:text-4xl">
                  {skill.name}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rotate-45 rounded-[2px] bg-[var(--accent-orange)]/75"
                />
              </div>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="animate-marquee-left flex shrink-0 items-center gap-6 pr-6 sm:gap-10 sm:pr-10"
          >
            {[...firstRow, ...firstRow].map((skill, idx) => (
              <div key={`r1-dup-${skill.name}-${idx}`} className="flex items-center gap-6 sm:gap-10">
                <span className="font-editorial text-2xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
                  {skill.name}
                </span>
                <span className="inline-block h-2 w-2 rotate-45 rounded-[2px] bg-[var(--accent-orange)]/75" />
              </div>
            ))}
          </div>
        </div>

        {/* Track 2: Rightward */}
        <div ref={track2Ref} className="flex overflow-hidden">
          <div className="animate-marquee-right flex shrink-0 items-center gap-6 pr-6 sm:gap-10 sm:pr-10">
            {[...secondRow, ...secondRow].map((skill, idx) => (
              <div key={`r2-${skill.name}-${idx}`} className="flex items-center gap-6 sm:gap-10">
                <span className="font-mono text-lg font-medium tracking-tight text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-orange)] sm:text-2xl">
                  {skill.name}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--border-subtle)] ring-2 ring-[var(--accent-orange)]/40"
                />
              </div>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="animate-marquee-right flex shrink-0 items-center gap-6 pr-6 sm:gap-10 sm:pr-10"
          >
            {[...secondRow, ...secondRow].map((skill, idx) => (
              <div key={`r2-dup-${skill.name}-${idx}`} className="flex items-center gap-6 sm:gap-10">
                <span className="font-mono text-lg font-medium tracking-tight text-[var(--text-secondary)] sm:text-2xl">
                  {skill.name}
                </span>
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--border-subtle)] ring-2 ring-[var(--accent-orange)]/40" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
