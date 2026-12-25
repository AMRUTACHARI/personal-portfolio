"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowLeft, Compass } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[75vh] max-w-4xl flex-col items-center justify-center px-4 py-32 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
        animate={{ opacity: 1, scale: 1, rotate: -3 }}
        transition={{ type: "spring", stiffness: 280, damping: 18 }}
        className="mb-6 inline-block rounded-2xl border-[2.5px] border-[#141819] bg-[var(--accent-orange)] px-6 py-2 font-mono text-sm font-bold text-[#141819] shadow-sticker"
      >
        ERROR 404 · PAGE NOT FOUND
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.08 }}
        className="text-hero font-editorial font-semibold text-[var(--text-primary)]"
      >
        Lost in the canvas.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.16 }}
        className="mt-4 max-w-md text-base text-[var(--text-secondary)]"
      >
        The route you&apos;re looking for doesn&apos;t exist or moved somewhere else. Head back
        home or explore my selected works.
      </motion.p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <MagneticButton
          href="/"
          className="rounded-full bg-[var(--bg-button)] px-6 py-3 text-sm font-semibold text-[var(--bg-primary)] hover:bg-[var(--accent-orange)] hover:text-[#141819]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back Home</span>
        </MagneticButton>
        <MagneticButton
          href="/work"
          className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-orange)]"
        >
          <Compass className="h-4 w-4 text-[var(--accent-orange)]" />
          <span>Browse Work</span>
        </MagneticButton>
      </div>
    </section>
  );
}
