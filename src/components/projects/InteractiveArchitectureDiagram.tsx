"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Cloud, Cpu, Database, Globe, Server, ShieldCheck } from "lucide-react";
import type { ArchitectureEdge, ArchitectureNode } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface InteractiveArchitectureDiagramProps {
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  summary: string;
}

const LAYER_ICONS: Record<ArchitectureNode["layer"], React.ComponentType<{ className?: string }>> = {
  Client: Globe,
  API: Server,
  Intelligence: Cpu,
  Data: Database,
  Auth: ShieldCheck,
  External: Cloud,
};

export function InteractiveArchitectureDiagram({
  nodes,
  edges,
  summary,
}: InteractiveArchitectureDiagramProps) {
  const [activeId, setActiveId] = useState<string>(nodes[0]?.id ?? "");

  const activeNode = nodes.find((n) => n.id === activeId) ?? nodes[0];
  const connectedIds = new Set<string>(
    edges
      .filter((e) => e.from === activeId || e.to === activeId)
      .flatMap((e) => [e.from, e.to])
  );

  const gridColsClass =
    nodes.length >= 5
      ? "sm:grid-cols-2 lg:grid-cols-5"
      : nodes.length === 4
        ? "sm:grid-cols-2 lg:grid-cols-4"
        : "sm:grid-cols-3";

  return (
    <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-orange)]">
            Interactive System Architecture
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">{summary}</p>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
          Click any node to inspect
        </span>
      </div>

      {/* Interactive Node Pipeline */}
      <div className={cn("grid gap-3", gridColsClass)}>
        {nodes.map((node, index) => {
          const Icon = LAYER_ICONS[node.layer] ?? Globe;
          const isSelected = node.id === activeId;
          const isConnected = connectedIds.has(node.id);

          return (
            <div key={node.id} className="relative flex items-stretch">
              <button
                type="button"
                onClick={() => setActiveId(node.id)}
                className={cn(
                  "flex w-full flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200",
                  isSelected
                    ? "border-[var(--accent-orange)] bg-[var(--accent-soft)] shadow-sm"
                    : isConnected
                      ? "border-[var(--accent-orange)]/45 bg-[var(--bg-secondary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 hover:border-[var(--accent-orange)]/60"
                )}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--bg-card)] text-[var(--text-primary)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      {node.layer}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">{node.label}</p>
                </div>

                <div className="mt-3 flex flex-wrap gap-1">
                  {node.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </button>

              {index < nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden items-center justify-center px-0.5 text-[var(--text-secondary)] lg:flex"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Node Detail Drawer */}
      {activeNode && (
        <motion.div
          key={activeNode.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-editorial text-lg font-semibold text-[var(--text-primary)]">
              {activeNode.label}
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {edges
                .filter((e) => e.from === activeNode.id || e.to === activeNode.id)
                .map((edge) => (
                  <span
                    key={`${edge.from}-${edge.to}`}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                  >
                    {edge.from} → {edge.to} ({edge.protocol})
                  </span>
                ))}
            </div>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {activeNode.summary}
          </p>
        </motion.div>
      )}
    </div>
  );
}
