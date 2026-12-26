"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  CloudRain,
  Dumbbell,
  Play,
  RotateCcw,
  ScanSearch,
  Sun,
  Moon,
  UserCheck,
} from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* 01. ATMOS AI — Drag through the day while sky & weather shift (Simulation) */
/* -------------------------------------------------------------------------- */
function AtmosDemo() {
  const [hour, setHour] = useState(14.5);
  const draggingRef = useRef(false);

  const updateFromPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const nextHour = Math.round((6 + ratio * 17) * 2) / 2;
    setHour(nextHour);
  };

  const formattedHour = `${String(Math.floor(hour)).padStart(2, "0")}:${
    hour % 1 === 0.5 ? "30" : "00"
  }`;

  const phase =
    hour < 8.5
      ? {
          label: "Dawn Coastal Mist",
          sky: "linear-gradient(180deg, #4B6A8E 0%, #DFAD8C 58%, #F8E5D0 100%)",
          ink: "#141819",
          badgeBg: "rgba(255,255,255,0.75)",
          isRain: false,
          isNight: false,
        }
      : hour < 15.5
        ? {
            label: "Bright Sun & Sea Breeze",
            sky: "linear-gradient(180deg, #3A82C4 0%, #99C9F2 55%, #E7F3FD 100%)",
            ink: "#102B43",
            badgeBg: "rgba(255,255,255,0.82)",
            isRain: false,
            isNight: false,
          }
        : hour < 19.5
          ? {
              label: "Monsoon Rain Front",
              sky: "linear-gradient(180deg, #273B52 0%, #567391 58%, #9BB0C4 100%)",
              ink: "#FFFFFF",
              badgeBg: "rgba(16,43,67,0.75)",
              isRain: true,
              isNight: false,
            }
          : {
              label: "Night Tide Horizon",
              sky: "linear-gradient(180deg, #0D1626 0%, #1C2E4A 65%, #2D4569 100%)",
              ink: "#F5FAFF",
              badgeBg: "rgba(13,22,38,0.8)",
              isRain: false,
              isNight: true,
            };

  const progress = (hour - 6) / 17;
  const arcX = 10 + progress * 80;
  const arcY = 74 - Math.sin(progress * Math.PI) * 52;

  return (
    <div className="space-y-3">
      <div
        onPointerDown={(e) => {
          draggingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromPointer(e);
        }}
        onPointerMove={(e) => {
          if (draggingRef.current) updateFromPointer(e);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        style={{ background: phase.sky, color: phase.ink }}
        className="relative h-36 w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border border-[var(--border-subtle)] p-3.5 touch-none sm:h-40"
      >
        {/* Celestial Body */}
        <div
          style={{ left: `${arcX}%`, top: `${arcY}%` }}
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-150"
        >
          {phase.isNight ? (
            <Moon className="h-7 w-7 text-[#E6F3FF] drop-shadow" />
          ) : (
            <Sun className="h-8 w-8 text-[#FFD27D] drop-shadow" />
          )}
        </div>

        {/* Simulated Rain Streaks */}
        {phase.isRain && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                "repeating-linear-gradient(110deg, transparent, transparent 14px, rgba(255,255,255,0.45) 14px, rgba(255,255,255,0.45) 15px)",
            }}
          />
        )}

        <div className="relative z-10 flex items-center justify-between gap-2">
          <span
            style={{ backgroundColor: phase.badgeBg }}
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold backdrop-blur-sm"
          >
            {phase.isRain ? <CloudRain className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            <span>{phase.label}</span>
          </span>
          <span
            style={{ backgroundColor: phase.badgeBg }}
            className="rounded-full px-2.5 py-1 font-mono text-[11px] font-bold"
          >
            {formattedHour}
          </span>
        </div>

        <p className="pointer-events-none absolute bottom-2.5 left-3.5 font-mono text-[10px] opacity-80">
          Drag sky or slide below
        </p>
      </div>

      <div className="flex items-center gap-3">
        <label htmlFor="atmos-hour-slider" className="font-mono text-[11px] text-[var(--text-secondary)]">
          06:00
        </label>
        <input
          id="atmos-hour-slider"
          type="range"
          min={6}
          max={23}
          step={0.5}
          value={hour}
          onChange={(e) => setHour(Number(e.target.value))}
          aria-label="Simulate time of day for weather preview"
          className="h-2 flex-1 cursor-pointer accent-[var(--accent-orange)]"
        />
        <span className="font-mono text-[11px] text-[var(--text-secondary)]">23:00</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 02. FLORAai — Move scanning lens over a leaf specimen (Simulation)         */
/* -------------------------------------------------------------------------- */
function FloraDemo() {
  const [lens, setLens] = useState({ x: 52, y: 48 });

  const moveFromPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const nx = Math.max(12, Math.min(88, ((e.clientX - r.left) / r.width) * 100));
    const ny = Math.max(15, Math.min(85, ((e.clientY - r.top) / r.height) * 100));
    setLens({ x: Math.round(nx), y: Math.round(ny) });
  };

  // Detect proximity to simulated sample spots
  const overBlightSpot = Math.hypot(lens.x - 62, lens.y - 42) < 18;
  const overMarginSpot = Math.hypot(lens.x - 36, lens.y - 62) < 18;

  const zoneReading = overBlightSpot
    ? "Simulated Spot: Circular dark lesion near midrib"
    : overMarginSpot
      ? "Simulated Spot: Mild chlorotic edge yellowing"
      : "Healthy Leaf Lamina (Simulated Tissue Scan)";

  return (
    <div className="space-y-3">
      <div
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          moveFromPointer(e);
        }}
        onPointerMove={(e) => {
          if (e.buttons > 0 || e.pointerType === "mouse") {
            moveFromPointer(e);
          }
        }}
        className="relative h-40 w-full cursor-none select-none overflow-hidden rounded-2xl border border-[#C8DBC1] bg-[#E5EDDF] touch-none"
      >
        {/* Base Healthy Leaf Illustration */}
        <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
          <path
            d="M40 128 C70 42, 175 18, 282 32 C255 112, 165 142, 40 128 Z"
            fill="#5E9E6E"
          />
          <path d="M48 122 Q 160 76, 272 36" stroke="#2D5A38" strokeWidth="2.5" fill="none" />
          <path d="M112 96 L138 66 M158 78 L184 48 M125 92 L156 112" stroke="#2D5A38" strokeWidth="1.6" />
        </svg>

        {/* Disease Layer Revealed Strictly Inside Circular Scanning Lens */}
        <div
          aria-hidden="true"
          style={{
            clipPath: `circle(34px at ${lens.x}% ${lens.y}%)`,
          }}
          className="pointer-events-none absolute inset-0 bg-[#1B3322]/25"
        >
          <svg viewBox="0 0 320 160" className="h-full w-full">
            <path
              d="M40 128 C70 42, 175 18, 282 32 C255 112, 165 142, 40 128 Z"
              fill="#3A6E47"
            />
            <circle cx="198" cy="68" r="11" fill="#7C3F1C" opacity="0.92" />
            <circle cx="198" cy="68" r="16" stroke="#D97706" strokeWidth="2" fill="none" />
            <circle cx="115" cy="99" r="9" fill="#B45309" opacity="0.88" />
            <circle cx="115" cy="99" r="14" stroke="#FBBF24" strokeWidth="1.8" fill="none" />
          </svg>
        </div>

        {/* Lens Ring Marker */}
        <div
          aria-hidden="true"
          style={{ left: `${lens.x}%`, top: `${lens.y}%` }}
          className="pointer-events-none absolute h-[68px] w-[68px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#183B25] bg-white/10 shadow-md ring-2 ring-[#D2EBA9]"
        >
          <ScanSearch className="absolute right-1.5 top-1.5 h-3.5 w-3.5 text-[#183B25]" />
        </div>

        <span className="pointer-events-none absolute bottom-2 left-3 rounded-full bg-[#183B25]/85 px-2.5 py-0.5 font-mono text-[10px] text-[#F1F5EC]">
          {zoneReading}
        </span>
      </div>

      {/* Keyboard & Touch Accessible Lens Position Slider */}
      <div className="flex items-center gap-3">
        <label htmlFor="flora-lens-x" className="font-mono text-[11px] text-[var(--text-secondary)]">
          Lens X
        </label>
        <input
          id="flora-lens-x"
          type="range"
          min={15}
          max={85}
          value={lens.x}
          onChange={(e) => setLens((p) => ({ ...p, x: Number(e.target.value) }))}
          aria-label="Move scanning lens horizontally across leaf"
          className="h-2 flex-1 cursor-pointer accent-[#2E6F40]"
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 03. GROSSFIT AI — Goal + Level + Equipment Sample Workout (Simulation)     */
/* -------------------------------------------------------------------------- */
const WORKOUT_LOOKUP: Record<
  string,
  Record<string, Array<{ name: string; scheme: string }>>
> = {
  None: {
    Beginner: [
      { name: "Bodyweight Squat", scheme: "3 × 12" },
      { name: "Incline Push-Up", scheme: "3 × 10" },
      { name: "Dead Bug Core Hold", scheme: "3 × 20s" },
    ],
    Intermediate: [
      { name: "Bulgarian Split Squat", scheme: "3 × 10 / leg" },
      { name: "Tempo Push-Up", scheme: "4 × 12" },
      { name: "Plank Shoulder Taps", scheme: "3 × 16" },
    ],
    Advanced: [
      { name: "Pistol Squat Progression", scheme: "4 × 6 / leg" },
      { name: "Decline Archer Push-Up", scheme: "4 × 8 / side" },
      { name: "Hollow Body Rock", scheme: "4 × 30s" },
    ],
  },
  Basic: {
    Beginner: [
      { name: "Dumbbell Goblet Squat", scheme: "3 × 10" },
      { name: "One-Arm DB Row", scheme: "3 × 10 / arm" },
      { name: "Resistance Band Press", scheme: "3 × 12" },
    ],
    Intermediate: [
      { name: "DB Romanian Deadlift", scheme: "4 × 10" },
      { name: "DB Floor Press", scheme: "4 × 10" },
      { name: "Band Pull-Apart", scheme: "3 × 15" },
    ],
    Advanced: [
      { name: "Heavy DB Front Squat", scheme: "4 × 8" },
      { name: "Renegade Row", scheme: "4 × 10" },
      { name: "Single-Arm DB Push Press", scheme: "4 × 8 / side" },
    ],
  },
  Gym: {
    Beginner: [
      { name: "Leg Press Machine", scheme: "3 × 12" },
      { name: "Lat Pulldown", scheme: "3 × 10" },
      { name: "Seated Cable Row", scheme: "3 × 12" },
    ],
    Intermediate: [
      { name: "Barbell Back Squat", scheme: "4 × 8" },
      { name: "Barbell Bench Press", scheme: "4 × 8" },
      { name: "Cable Face Pull", scheme: "3 × 15" },
    ],
    Advanced: [
      { name: "Barbell Deadlift", scheme: "4 × 5" },
      { name: "Weighted Pull-Up", scheme: "4 × 8" },
      { name: "Incline Barbell Press", scheme: "4 × 6" },
    ],
  },
};

function GrossFitDemo() {
  const [goal, setGoal] = useState<"Bulking" | "Cutting" | "Weight Loss">("Bulking");
  const [level, setLevel] = useState<"Beginner" | "Intermediate" | "Advanced">("Beginner");
  const [equipment, setEquipment] = useState<"None" | "Basic" | "Gym">("Basic");

  const exercises = WORKOUT_LOOKUP[equipment][level];
  const restCue =
    goal === "Bulking"
      ? "75s rest · Controlled hypertrophy pace"
      : goal === "Cutting"
        ? "45s rest · Brisk density pace"
        : "35s rest · Steady circuit flow";

  return (
    <div className="space-y-3">
      <div className="grid gap-2 sm:grid-cols-3">
        <div className="space-y-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
            Goal
          </span>
          <div className="flex flex-wrap gap-1">
            {(["Bulking", "Cutting", "Weight Loss"] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGoal(g)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors",
                  goal === g
                    ? "border-[#141819] bg-[#D6F65A] text-[#141819]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
                )}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
            Level
          </span>
          <div className="flex flex-wrap gap-1">
            {(["Beginner", "Intermediate", "Advanced"] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLevel(l)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors",
                  level === l
                    ? "border-[#141819] bg-[#D6F65A] text-[#141819]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
                )}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
            Equipment
          </span>
          <div className="flex flex-wrap gap-1">
            {(["None", "Basic", "Gym"] as const).map((eq) => (
              <button
                key={eq}
                type="button"
                onClick={() => setEquipment(eq)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors",
                  equipment === eq
                    ? "border-[#141819] bg-[#D6F65A] text-[#141819]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
                )}
              >
                {eq}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
            <Dumbbell className="h-3.5 w-3.5 text-[var(--accent-orange)]" />
            Sample Split: {goal} · {level} ({equipment})
          </span>
          <span className="font-mono text-[10px] text-[var(--text-secondary)]">{restCue}</span>
        </div>
        <div className="grid gap-1.5 sm:grid-cols-3">
          {exercises.map((ex) => (
            <div
              key={ex.name}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2"
            >
              <p className="text-xs font-semibold text-[var(--text-primary)]">{ex.name}</p>
              <p className="font-mono text-[10px] text-[var(--accent-orange)]">{ex.scheme}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 04. AgentOS — Task handoff to Human Approval step (Simulation)             */
/* -------------------------------------------------------------------------- */
const AGENT_STEPS = [
  { role: "Planner Agent", note: "Breaks task into scoped steps" },
  { role: "Worker Agent", note: "Prepares structured draft payload" },
  { role: "Human Approval", note: "Waits for user sign-off before execution" },
];

function AgentOsDemo() {
  const reducedMotion = usePrefersReducedMotion();
  const [task, setTask] = useState("Prepare weekly project changelog");
  const [stage, setStage] = useState<number>(0); // 0=idle, 1=planner, 2=worker, 3=awaiting-approval, 4=approved
  const timerRefs = useRef<number[]>([]);

  const clearTimers = () => {
    timerRefs.current.forEach((id) => window.clearTimeout(id));
    timerRefs.current = [];
  };

  useEffect(() => clearTimers, []);

  const runSimulation = () => {
    clearTimers();
    if (!task.trim()) return;
    if (reducedMotion) {
      setStage(3);
      return;
    }
    setStage(1);
    timerRefs.current.push(
      window.setTimeout(() => setStage(2), 450),
      window.setTimeout(() => setStage(3), 950)
    );
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          aria-label="Task for simulated AgentOS pipeline"
          placeholder="Enter a task to route..."
          className="min-w-0 flex-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent-orange)] focus:outline-none"
        />
        <button
          type="button"
          onClick={runSimulation}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-button)] px-4 py-1.5 text-xs font-semibold text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-orange)] hover:text-[#141819]"
        >
          <Play className="h-3 w-3" />
          <span>Run Pipeline</span>
        </button>
      </div>

      {/* 3-Step Handoff Track */}
      <div className="grid gap-2 sm:grid-cols-3">
        {AGENT_STEPS.map((item, idx) => {
          const stepNum = idx + 1;
          const active = stage === stepNum;
          const done = stage > stepNum || (stage === 4 && stepNum <= 3);
          return (
            <div
              key={item.role}
              className={cn(
                "rounded-xl border p-2.5 transition-colors",
                done
                  ? "border-[var(--accent-green)]/60 bg-[var(--accent-green)]/10"
                  : active
                    ? "border-[var(--accent-orange)] bg-[var(--accent-soft)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
              )}
            >
              <p className="font-mono text-[10px] font-semibold uppercase text-[var(--text-primary)]">
                0{stepNum}. {item.role}
              </p>
              <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">{item.note}</p>
            </div>
          );
        })}
      </div>

      {/* Human Approval Step Controls */}
      {stage === 3 && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
            <UserCheck className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            Paused at Human Approval for &ldquo;{task}&rdquo;
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStage(4)}
              className="rounded-full bg-[var(--accent-green)] px-3 py-1 font-semibold text-[#141819]"
            >
              Approve
            </button>
            <button
              type="button"
              onClick={() => setStage(0)}
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 font-semibold text-[var(--text-primary)]"
            >
              Revise
            </button>
          </div>
        </div>
      )}

      {stage === 4 && (
        <div className="flex items-center justify-between rounded-xl border border-[var(--accent-green)]/40 bg-[var(--accent-green)]/10 px-3.5 py-2 text-xs text-[var(--text-primary)]">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="h-4 w-4 text-[var(--accent-green)]" />
            Human approval recorded — simulated run complete.
          </span>
          <button
            type="button"
            onClick={() => setStage(0)}
            aria-label="Reset AgentOS simulation"
            className="inline-flex items-center gap-1 font-mono text-[11px] hover:text-[var(--accent-orange)]"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>
      )}
    </div>
  );
}

export function ProjectInteractiveDemo({ slug }: { slug: string }) {
  return (
    <div className="mt-5 rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-3.5 sm:p-4">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-orange)]">
          Play With It · Interactive Simulation
        </span>
        <span className="font-mono text-[10px] text-[var(--text-secondary)]">
          Simulated demo (not live metrics)
        </span>
      </div>

      {slug === "atmos-ai" && <AtmosDemo />}
      {slug === "flora-ai" && <FloraDemo />}
      {slug === "grossfit-ai" && <GrossFitDemo />}
      {slug === "agentos" && <AgentOsDemo />}
    </div>
  );
}
