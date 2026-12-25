"use client";

import React from "react";
import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProjectStatus } from "@/types/portfolio";

interface DevelopmentStatusProps {
  status: ProjectStatus;
  className?: string;
}

export function DevelopmentStatus({ status, className }: DevelopmentStatusProps) {
  const isInDevelopment = status === "In Development";
  const isDeployed = status === "Deployed Live" || status === "Deployed Prototype";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold tracking-wide",
        isInDevelopment
          ? "border-[#F59E0B]/35 bg-[#FEF3C7] text-[#92400E] dark:border-[#F59E0B]/30 dark:bg-[#F59E0B]/15 dark:text-[#FCD34D]"
          : isDeployed
            ? "border-[#48B86B]/35 bg-[#48B86B]/12 text-[#166534] dark:text-[#6EE796]"
            : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)]",
        className
      )}
    >
      <span className="relative flex h-2 w-2">
        {(isInDevelopment || isDeployed) && (
          <span
            className={cn(
              "absolute inline-flex h-full w-full animate-ping rounded-full opacity-70",
              isInDevelopment ? "bg-[#F59E0B]" : "bg-[#48B86B]"
            )}
          />
        )}
        <span
          className={cn(
            "relative inline-flex h-2 w-2 rounded-full",
            isInDevelopment
              ? "bg-[#F59E0B]"
              : isDeployed
                ? "bg-[#48B86B]"
                : "bg-[var(--accent-orange)]"
          )}
        />
      </span>
      <span>{status}</span>
    </span>
  );
}

export function ComingSoonBadge({
  label = "Coming Soon",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <span
      aria-label={label}
      className={cn(
        "inline-flex select-none items-center gap-1.5 rounded-full border border-[#E3E5DF] bg-[#F5F5F0] px-4 py-2 font-mono text-xs font-medium text-[#6B7069] dark:border-[var(--border-subtle)] dark:bg-[var(--bg-secondary)] dark:text-[var(--text-secondary)]",
        className
      )}
    >
      <Clock className="h-3.5 w-3.5 text-[#507A60]" />
      <span>{label}</span>
    </span>
  );
}
