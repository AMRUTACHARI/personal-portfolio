"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2, CircleDashed, Clock, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export type MilestoneState = "Completed" | "In Progress" | "Planned" | "Unverified";

export interface RoadmapMilestone {
  number: string;
  title: string;
  state: MilestoneState;
  summary: string;
  deliverables: string[];
}

interface ProjectTimelineProps {
  milestones: RoadmapMilestone[];
}

const STATE_STYLES: Record<
  MilestoneState,
  {
    badge: string;
    dot: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  Completed: {
    badge: "border-[#507A60]/30 bg-[#507A60]/12 text-[#2F533D] dark:text-[#86EFAC]",
    dot: "bg-[#507A60]",
    icon: CheckCircle2,
  },
  "In Progress": {
    badge: "border-[#F59E0B]/35 bg-[#FEF3C7] text-[#92400E] dark:bg-[#F59E0B]/15 dark:text-[#FCD34D]",
    dot: "bg-[#F59E0B]",
    icon: Clock,
  },
  Planned: {
    badge: "border-[#E3E5DF] bg-[#F5F5F0] text-[#6B7069] dark:border-[var(--border-subtle)] dark:bg-[var(--bg-secondary)] dark:text-[var(--text-secondary)]",
    dot: "bg-[#A3A8A0]",
    icon: CircleDashed,
  },
  Unverified: {
    badge: "border-dashed border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)]",
    dot: "bg-[var(--border-subtle)]",
    icon: HelpCircle,
  },
};

export function ProjectTimeline({ milestones }: ProjectTimelineProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = milestones[selectedIdx] ?? milestones[0];

  return (
    <div className="rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-7">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[#507A60]">
            Interactive Development Roadmap
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Click any milestone to inspect scope. Only verified phases are marked completed.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-[11px] font-mono">
          {(["Completed", "In Progress", "Planned", "Unverified"] as MilestoneState[]).map((st) => (
            <span key={st} className={cn("rounded-full border px-2.5 py-0.5", STATE_STYLES[st].badge)}>
              {st}
            </span>
          ))}
        </div>
      </div>

      {/* Interactive Vertical/Grid Milestone Selector */}
      <div className="grid gap-3 md:grid-cols-12">
        <div className="space-y-2 md:col-span-6">
          {milestones.map((m, idx) => {
            const style = STATE_STYLES[m.state];
            const Icon = style.icon;
            const isSelected = idx === selectedIdx;

            return (
              <button
                key={m.number}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={cn(
                  "flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all",
                  isSelected
                    ? "border-[#507A60] bg-[#507A60]/8 shadow-sm"
                    : "border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 hover:border-[#507A60]/50"
                )}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className={cn("h-2.5 w-2.5 shrink-0 rounded-full", style.dot)} />
                  <span className="font-mono text-xs font-semibold text-[var(--text-secondary)]">
                    {m.number}
                  </span>
                  <span className="truncate text-sm font-semibold text-[var(--text-primary)]">
                    {m.title}
                  </span>
                </div>
                <span
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold",
                    style.badge
                  )}
                >
                  <Icon className="h-3 w-3" />
                  {m.state}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Milestone Inspector */}
        {active && (
          <motion.div
            key={active.number}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 md:col-span-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-[#507A60]">
                  Milestone {active.number}
                </span>
                <span
                  className={cn(
                    "rounded-full border px-3 py-0.5 font-mono text-[11px] font-semibold",
                    STATE_STYLES[active.state].badge
                  )}
                >
                  {active.state}
                </span>
              </div>
              <h3 className="mt-3 font-editorial text-2xl font-semibold text-[var(--text-primary)]">
                {active.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {active.summary}
              </p>
            </div>

            <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                Planned Deliverables
              </p>
              <ul className="mt-2 space-y-1.5 text-xs text-[var(--text-primary)]">
                {active.deliverables.map((d) => (
                  <li key={d}>• {d}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
