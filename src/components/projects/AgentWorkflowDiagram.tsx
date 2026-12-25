"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  FileOutput,
  MessageSquare,
  SearchCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

interface WorkflowStage {
  id: string;
  step: string;
  title: string;
  tooltip: string;
  detail: string;
  icon: React.ComponentType<{ className?: string }>;
}

const STAGES: WorkflowStage[] = [
  {
    id: "request",
    step: "01",
    title: "User Request",
    tooltip: "Captures user goal, constraints, and workspace context",
    detail:
      "A natural-language task or trigger enters the AgentOS workspace with explicit user parameters and permission boundaries.",
    icon: MessageSquare,
  },
  {
    id: "analysis",
    step: "02",
    title: "Task Analysis",
    tooltip: "Decomposes request into structured sequential subtasks",
    detail:
      "A planner breaks the prompt into inspectable steps with typed input/output contracts rather than one opaque prompt.",
    icon: SearchCheck,
  },
  {
    id: "selection",
    step: "03",
    title: "AI Agent Selection",
    tooltip: "Routes each subtask to a specialized agent role",
    detail:
      "Matches each step to an appropriate specialized agent (researcher, writer, analyst) with scoped tool permissions.",
    icon: Bot,
  },
  {
    id: "execution",
    step: "04",
    title: "Task Execution",
    tooltip: "Runs scoped agent calls and API integrations",
    detail:
      "Workers execute assigned steps asynchronously while streaming live state events to the workspace monitor.",
    icon: Cpu,
  },
  {
    id: "validation",
    step: "05",
    title: "Result Validation",
    tooltip: "Checks schema compliance and human review gates",
    detail:
      "Validates structured JSON outputs against expected schemas and optionally pauses for human-in-the-loop approval.",
    icon: CheckCircle2,
  },
  {
    id: "output",
    step: "06",
    title: "Final Output",
    tooltip: "Delivers auditable result and logs run history",
    detail:
      "Publishes the final artifact, persists execution logs in Supabase PostgreSQL, and surfaces productivity summaries.",
    icon: FileOutput,
  },
];

export function AgentWorkflowDiagram() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!autoPlay || reducedMotion) return;
    const t = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % STAGES.length);
    }, 2600);
    return () => window.clearInterval(t);
  }, [autoPlay, reducedMotion]);

  const current = STAGES[activeIdx];

  return (
    <div className="rounded-[28px] border border-[#E3E5DF] bg-[#FFFEFA] p-5 text-[#20221F] shadow-sm dark:border-[var(--border-subtle)] dark:bg-[var(--bg-card)] dark:text-[var(--text-primary)] sm:p-7">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#507A60]">
            Proposed AI Agent Workflow (Concept)
          </span>
          <p className="mt-1 text-sm text-[#6B7069] dark:text-[var(--text-secondary)]">
            Hover or click any stage to inspect how AgentOS routes tasks cleanly from input to verified output.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAutoPlay((v) => !v)}
          className="rounded-full border border-[#E3E5DF] bg-[#F5F5F0] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#20221F] transition-colors hover:border-[#507A60] dark:border-[var(--border-subtle)] dark:bg-[var(--bg-secondary)] dark:text-[var(--text-primary)]"
        >
          {autoPlay ? "Pause Flow" : "Auto-Play Flow"}
        </button>
      </div>

      {/* Horizontal / Responsive Connected Nodes */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        {STAGES.map((stage, idx) => {
          const Icon = stage.icon;
          const active = idx === activeIdx;
          return (
            <div key={stage.id} className="relative flex items-center">
              <button
                type="button"
                title={stage.tooltip}
                onClick={() => {
                  setAutoPlay(false);
                  setActiveIdx(idx);
                }}
                className={cn(
                  "group relative flex h-full w-full flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-300",
                  active
                    ? "border-[#507A60] bg-[#507A60]/10 shadow-sm"
                    : "border-[#E3E5DF] bg-[#F5F5F0]/70 hover:border-[#507A60]/50 dark:border-[var(--border-subtle)] dark:bg-[var(--bg-secondary)]"
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-xl transition-colors",
                      active
                        ? "bg-[#507A60] text-white"
                        : "bg-white text-[#20221F] dark:bg-[var(--bg-card)] dark:text-[var(--text-primary)]"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-[#6B7069] dark:text-[var(--text-secondary)]">
                    {stage.step}
                  </span>
                </div>

                <div className="mt-3">
                  <p className="text-xs font-semibold leading-snug">{stage.title}</p>
                  <p className="mt-1 line-clamp-2 text-[10px] text-[#6B7069] dark:text-[var(--text-secondary)]">
                    {stage.tooltip}
                  </p>
                </div>
              </button>

              {idx < STAGES.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden items-center justify-center px-0.5 lg:flex"
                >
                  <motion.span
                    animate={
                      active && !reducedMotion
                        ? { x: [0, 3, 0], opacity: [0.5, 1, 0.5] }
                        : { x: 0, opacity: 0.45 }
                    }
                    transition={{ duration: 1.2, repeat: Infinity }}
                    className="text-[#507A60]"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </motion.span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Stage Explanation Box */}
      <motion.div
        key={current.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="mt-5 rounded-2xl border border-[#E3E5DF] bg-[#F5F5F0] p-4 dark:border-[var(--border-subtle)] dark:bg-[var(--bg-secondary)] sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-editorial text-lg font-semibold">
            {current.step}. {current.title}
          </p>
          <span className="rounded-full bg-[#507A60]/15 px-3 py-0.5 font-mono text-[11px] font-semibold text-[#507A60]">
            Stage {activeIdx + 1} of {STAGES.length}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-[#6B7069] dark:text-[var(--text-secondary)]">
          {current.detail}
        </p>
      </motion.div>
    </div>
  );
}
