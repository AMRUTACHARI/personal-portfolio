"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Database,
  Layers,
  Layout,
  LayoutGrid,
  List,
  PenTool,
  Plug,
  Smartphone,
  Sparkles,
  Wand2,
} from "lucide-react";
import { servicesData } from "@/data/services";
import type { ServiceItem } from "@/types/portfolio";
import { ClipLabel, HairlineReveal } from "@/components/animations/ClipReveal";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<ServiceItem["iconName"], React.ComponentType<{ className?: string }>> = {
  layout: Layout,
  layers: Layers,
  smartphone: Smartphone,
  "pen-tool": PenTool,
  sparkles: Sparkles,
  plug: Plug,
  wand: Wand2,
  database: Database,
};

export function WhatIDoSection() {
  const reducedMotion = usePrefersReducedMotion();
  const [viewMode, setViewMode] = useState<"grid" | "index">("grid");

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-20 sm:px-8 sm:py-28">
      {/* Section Header */}
      <div className="mb-10 grid gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <div className="mb-4 flex items-center gap-3">
            <ClipLabel>What I Do</ClipLabel>
            <span className="font-mono text-xs text-[var(--text-secondary)]">
              08 Core Capabilities
            </span>
          </div>
          <motion.h2
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-section font-editorial font-semibold text-[var(--text-primary)]"
          >
            Turning ideas into interactive digital experiences.
          </motion.h2>
        </div>

        <div className="flex flex-col items-start gap-4 md:col-span-4 md:items-end">
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] md:text-right">
            Every interface is built from first principles—combining editorial typography, clean
            state architecture, and purposeful motion.
          </p>

          {/* Grid vs Hairline Index Toggle */}
          <div
            role="group"
            aria-label="Capabilities layout view"
            className="inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                viewMode === "grid"
                  ? "bg-[var(--text-primary)] text-[var(--bg-primary)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Cards</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("index")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                viewMode === "index"
                  ? "bg-[var(--text-primary)] text-[var(--bg-primary)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              <List className="h-3.5 w-3.5" />
              <span>Hairline</span>
            </button>
          </div>
        </div>
      </div>

      <HairlineReveal className="mb-10" />

      {viewMode === "grid" ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {servicesData.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <motion.article
                key={service.number}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: Math.min(index * 0.05, 0.35),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[var(--accent-orange)]/70 hover:bg-[var(--bg-secondary)] hover:shadow-card"
              >
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] transition-all duration-300 group-hover:scale-105 group-hover:border-[var(--accent-orange)] group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent-orange)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-sm font-semibold text-[var(--text-secondary)] transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[var(--accent-orange)]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-editorial text-xl font-semibold text-[var(--text-primary)]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[var(--bg-secondary)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors group-hover:bg-[var(--bg-card)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      ) : (
        /* Fiddle-inspired Swiss Hairline Index Rows */
        <div className="divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
          {servicesData.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <div
                key={service.number}
                className="group grid items-center gap-4 px-2 py-5 transition-colors duration-200 hover:bg-[var(--bg-secondary)]/75 md:grid-cols-12 md:px-4"
              >
                <div className="flex items-center gap-3 md:col-span-4">
                  <span className="font-mono text-xs font-semibold text-[var(--accent-orange)]">
                    {service.number}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors group-hover:border-[#141819] group-hover:bg-[var(--text-primary)] group-hover:text-[var(--bg-primary)]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="font-editorial text-xl font-semibold text-[var(--text-primary)]">
                    {service.title}
                  </h3>
                </div>

                <p className="text-sm text-[var(--text-secondary)] md:col-span-5">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-1.5 md:col-span-3 md:justify-end">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors group-hover:border-[var(--accent-orange)]/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
