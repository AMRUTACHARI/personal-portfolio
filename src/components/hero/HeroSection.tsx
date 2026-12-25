"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDownRight, Layers } from "lucide-react";
import { profileConfig } from "@/data/profile";
import { CharacterReveal } from "@/components/ui/CharacterReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useAtmosphere } from "@/components/providers/AtmosphereProvider";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

const MODE_LABELS = {
  editorial: "Waves",
  blueprint: "Orbits",
  kinetic: "Kinetic",
} as const;

export function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const { mode, cycleMode } = useAtmosphere();
  const words = profileConfig.heroRotatingWords;

  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 2700);
    return () => window.clearInterval(interval);
  }, [reducedMotion, words.length]);

  const current = words[wordIndex];

  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-10 pt-28 sm:px-8 sm:pb-14 sm:pt-36">
      {/* Subtle decorative Swiss coordinate cue */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8 flex justify-center"
      >
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-1.5 text-xs font-medium text-[var(--text-secondary)] shadow-sm sm:text-sm">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-green)] opacity-65" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent-green)]" />
          </span>
          <span>{profileConfig.availability}</span>
          <span className="hidden text-[var(--border-subtle)] sm:inline">•</span>
          <span className="hidden font-mono text-xs text-[var(--text-secondary)] sm:inline">
            {profileConfig.location}
          </span>
        </div>
      </motion.div>

      {/* Main Centered Editorial Headline */}
      <div className="relative mx-auto max-w-5xl text-center">
        {/* Handwritten annotation floating top-left on larger screens */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, rotate: -6, y: 8 }}
          animate={{ opacity: 1, rotate: -4, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          aria-hidden="true"
          className="pointer-events-none mb-3 hidden items-center justify-center gap-2 text-[var(--accent-orange)] md:flex"
        >
          <span className="text-hand">BCA Student &amp; Creative Developer</span>
          <svg
            width="44"
            height="24"
            viewBox="0 0 44 24"
            fill="none"
            className="text-[var(--accent-orange)]"
          >
            <motion.path
              d="M2 16C14 6 28 5 40 14M40 14L33 15M40 14L37 7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reducedMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            />
          </svg>
        </motion.div>

        <h1 className="text-hero font-editorial font-semibold text-[var(--text-primary)]">
          <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:gap-x-4">
            <CharacterReveal text="I" delay={0.05} />

            {/* Fixed-width sticker slot prevents any horizontal layout shift */}
            <span className="relative inline-flex min-w-[4.7ch] items-center justify-center align-middle sm:min-w-[5.1ch]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={current.word}
                  initial={
                    reducedMotion
                      ? { opacity: 1 }
                      : {
                          opacity: 0,
                          y: 16,
                          scale: 0.88,
                          rotate: current.rotation - 4,
                        }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    rotate: current.rotation,
                  }}
                  exit={
                    reducedMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          y: -16,
                          scale: 0.9,
                          rotate: current.rotation + 4,
                        }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 20,
                    mass: 0.75,
                  }}
                  className="inline-block select-none rounded-2xl border-[2.5px] border-[#141819] bg-[var(--accent-orange)] px-4 py-1 text-[#141819] shadow-sticker sm:px-6 sm:py-1.5"
                >
                  {current.word}
                </motion.span>
              </AnimatePresence>
            </span>

            <CharacterReveal text="Digital" delay={0.14} />
          </span>
          <br className="hidden sm:block" />
          <span className="mt-1 inline-block sm:mt-2">
            <CharacterReveal text="Experiences That Matter." delay={0.26} />
          </span>
        </h1>

        {/* Supporting editorial paragraph */}
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:mt-8 sm:text-lg"
        >
          {profileConfig.heroSupportingText}
        </motion.p>

        {/* Subtle CTA row */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          <MagneticButton
            href="/#work"
            className="touch-manipulation rounded-full bg-[var(--bg-button)] px-5 py-3 text-sm font-semibold text-[var(--bg-primary)] shadow-sm hover:bg-[var(--accent-orange)] hover:text-[#141819] sm:px-6"
          >
            <span>Explore Selected Works</span>
            <ArrowDownRight className="h-4 w-4" />
          </MagneticButton>

          <MagneticButton
            onClick={(e) => cycleMode(e)}
            ariaLabel="Toggle whole-page interactive background mode"
            className="touch-manipulation rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-orange)]"
          >
            <Layers className="h-4 w-4 text-[var(--accent-orange)]" />
            <span>Backdrop: {MODE_LABELS[mode]}</span>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
