"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { profileConfig } from "@/data/profile";
import { formatIndiaTime } from "@/lib/utils";
import { ClipLabel, HairlineReveal } from "@/components/animations/ClipReveal";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

interface PillarConfig {
  index: string;
  title: string;
  subtitle: string;
  detail: string;
  mode: "vector-grid" | "wave" | "network" | "orbit";
}

const PILLARS: PillarConfig[] = [
  {
    index: "01",
    title: "Design-Led UI",
    subtitle: "Hairline precision & clarity",
    detail:
      "Interfaces built on intentional grids, fluid clamp() typography, and high-contrast legibility across every screen width.",
    mode: "vector-grid",
  },
  {
    index: "02",
    title: "Kinetic Motion",
    subtitle: "60 FPS tactile response",
    detail:
      "Purposeful GSAP ScrollTrigger choreography, damped springs, and smooth clip-path reveals that respect reduced-motion settings.",
    mode: "wave",
  },
  {
    index: "03",
    title: "Full-Stack Craft",
    subtitle: "Typed APIs & clean schemas",
    detail:
      "Connecting React and Next.js frontends to FastAPI, Node.js, Supabase, and MongoDB with Zod and Pydantic validation.",
    mode: "network",
  },
  {
    index: "04",
    title: "Applied AI",
    subtitle: "Human-centered intelligence",
    detail:
      "Wrapping weather models, botanical diagnostics, and fitness classifiers in calm, transparent interfaces users can trust.",
    mode: "orbit",
  },
];

function HarmonyCanvas({ mode }: { mode: PillarConfig["mode"] }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
    };
    resize();

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = rect.width;
      const h = rect.height;
      if (w === 0 || h === 0) return;

      const styles = getComputedStyle(document.documentElement);
      const ink = styles.getPropertyValue("--text-primary").trim() || "#141819";
      const accent = styles.getPropertyValue("--accent-orange").trim() || "#F59563";
      const border = styles.getPropertyValue("--border-subtle").trim() || "#E8E5DF";

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      const px = pointerRef.current.x * w;
      const py = pointerRef.current.y * h;

      if (mode === "vector-grid") {
        const cols = 6;
        const rows = 4;
        const gapX = w / (cols + 1);
        const gapY = h / (rows + 1);
        ctx.lineWidth = 1.4;
        for (let i = 1; i <= cols; i++) {
          for (let j = 1; j <= rows; j++) {
            const cx = i * gapX;
            const cy = j * gapY;
            const angle = Math.atan2(py - cy, px - cx);
            const dist = Math.hypot(px - cx, py - cy);
            const near = dist < 85;
            ctx.strokeStyle = near ? accent : border;
            ctx.beginPath();
            ctx.moveTo(cx - Math.cos(angle) * 7, cy - Math.sin(angle) * 7);
            ctx.lineTo(cx + Math.cos(angle) * 7, cy + Math.sin(angle) * 7);
            ctx.stroke();
          }
        }
      } else if (mode === "wave") {
        const amp = pointerRef.current.active ? 18 + pointerRef.current.y * 14 : 16;
        const freq = 0.032 + pointerRef.current.x * 0.02;
        for (let layer = 0; layer < 3; layer++) {
          ctx.beginPath();
          ctx.lineWidth = layer === 0 ? 1.8 : 1;
          ctx.strokeStyle = layer === 0 ? accent : border;
          for (let x = 0; x <= w; x += 4) {
            const y =
              h / 2 +
              Math.sin(x * freq + time * (1.2 + layer * 0.35) + layer * 1.1) *
                (amp - layer * 4);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      } else if (mode === "network") {
        const nodes = [
          { x: 0.2, y: 0.3 },
          { x: 0.5, y: 0.22 },
          { x: 0.8, y: 0.35 },
          { x: 0.3, y: 0.72 },
          { x: 0.68, y: 0.75 },
        ].map((n, idx) => ({
          x: n.x * w + (pointerRef.current.active ? (pointerRef.current.x - 0.5) * (10 + idx * 3) : 0),
          y: n.y * h + (pointerRef.current.active ? (pointerRef.current.y - 0.5) * (10 + idx * 3) : 0),
        }));

        ctx.strokeStyle = border;
        ctx.lineWidth = 1.1;
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
        nodes.forEach((n, idx) => {
          ctx.beginPath();
          ctx.arc(n.x, n.y, idx === 1 ? 5 : 3.5, 0, Math.PI * 2);
          ctx.fillStyle = idx === 1 ? accent : ink;
          ctx.fill();
        });
      } else {
        const cx = w / 2 + (pointerRef.current.active ? (pointerRef.current.x - 0.5) * 14 : 0);
        const cy = h / 2 + (pointerRef.current.active ? (pointerRef.current.y - 0.5) * 14 : 0);
        [24, 42, 60].forEach((r, idx) => {
          ctx.beginPath();
          ctx.strokeStyle = idx === 1 ? accent : border;
          ctx.lineWidth = idx === 1 ? 1.5 : 1;
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.stroke();

          const orbAngle = time * (idx % 2 === 0 ? 1 : -1.2) + idx * 2;
          ctx.beginPath();
          ctx.arc(cx + Math.cos(orbAngle) * r, cy + Math.sin(orbAngle) * r, 3, 0, Math.PI * 2);
          ctx.fillStyle = idx === 1 ? accent : ink;
          ctx.fill();
        });
      }

      ctx.restore();
      if (!reducedMotion) {
        time += 0.024;
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();
    window.addEventListener("resize", resize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [mode, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)),
          y: Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)),
          active: true,
        };
      }}
      onPointerLeave={() => {
        pointerRef.current = { x: 0.5, y: 0.5, active: false };
      }}
      className="h-36 w-full cursor-crosshair rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65"
    />
  );
}

export function EngineeringHarmonySection() {
  const [istTime, setIstTime] = useState("--:--");
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const update = () => setIstTime(formatIndiaTime());
    update();
    const t = window.setInterval(update, 1000);
    return () => window.clearInterval(t);
  }, []);

  return (
    <section
      aria-label="Design-Led Engineering Approach"
      className="mx-auto max-w-[1200px] px-4 py-16 sm:px-8 sm:py-24"
    >
      {/* Fiddle-inspired Live Editorial Telemetry Bar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
        <div className="flex items-center gap-3">
          <ClipLabel>Design–Led Engineering</ClipLabel>
          <span className="hidden sm:inline">{profileConfig.location}</span>
        </div>
        <div className="flex items-center gap-4">
          <span>IST {istTime}</span>
          <span className="inline-flex items-center gap-1.5 text-[var(--text-primary)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-green)]" />
            {profileConfig.education}
          </span>
        </div>
      </div>

      <HairlineReveal className="mb-10" />

      {/* Asymmetric Statement Grid */}
      <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 className="text-section font-editorial font-semibold text-[var(--text-primary)]">
            Precise engineering meets expressive interfaces.
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base lg:col-span-5">
          Move your pointer across any module below. Every portfolio build balances visual rhythm,
          responsive motion, and structured full-stack architecture.
        </p>
      </div>

      {/* 4 Interactive Harmony Cells */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map((pillar, idx) => (
          <motion.article
            key={pillar.index}
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            className="group flex flex-col justify-between rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 transition-all duration-300 hover:border-[var(--accent-orange)]/70"
          >
            <div>
              <div className="mb-3 flex items-center justify-between font-mono text-xs">
                <span className="font-semibold text-[var(--accent-orange)]">{pillar.index}</span>
                <span className="rounded-[4px] border border-[var(--border-subtle)] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[var(--text-secondary)] transition-colors duration-200 group-hover:border-[#141819] group-hover:bg-[var(--text-primary)] group-hover:text-[var(--bg-primary)]">
                  {pillar.subtitle}
                </span>
              </div>

              <HarmonyCanvas mode={pillar.mode} />

              <h3 className="mt-4 flex items-center justify-between font-editorial text-xl font-semibold text-[var(--text-primary)]">
                <span>{pillar.title}</span>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-orange)]" />
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {pillar.detail}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
