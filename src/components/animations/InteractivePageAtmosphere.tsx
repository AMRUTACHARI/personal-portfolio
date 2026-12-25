"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Orbit, Sparkles, Waves } from "lucide-react";
import {
  type AtmosphereMode,
  useAtmosphere,
} from "@/components/providers/AtmosphereProvider";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

const MODES: Array<{
  id: AtmosphereMode;
  label: string;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "kinetic", label: "Kinetic", hint: "Handwritten 'A' monogram & scroll wave field", icon: Sparkles },
  { id: "editorial", label: "Waves", hint: "Flowing topographic scroll ribbons", icon: Waves },
  { id: "blueprint", label: "Orbits", hint: "Parallax constellation network", icon: Orbit },
];

interface BurstWave {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

/**
 * Draws the user's handwritten "A" monogram centered around (cx, cy)
 * normalized from the 64x64 glyph coordinate space (visual center ~32, 32).
 */
function drawHandwrittenA(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  rotationRad: number
) {
  const s = size / 64;
  ctx.save();
  ctx.translate(cx, cy);
  if (rotationRad !== 0) ctx.rotate(rotationRad);
  ctx.scale(s, s);
  ctx.translate(-32, -32);

  // Inner vertical-ish tapered stem
  ctx.beginPath();
  ctx.moveTo(24.5, 10.5);
  ctx.bezierCurveTo(25.2, 20.5, 25.8, 31, 26.2, 42);
  ctx.stroke();

  // Long diagonal right leg
  ctx.beginPath();
  ctx.moveTo(24.5, 10.5);
  ctx.bezierCurveTo(31.5, 23.5, 39, 38.5, 46.5, 53.5);
  ctx.stroke();

  // Ascending slanted crossbar
  ctx.beginPath();
  ctx.moveTo(19.5, 36.2);
  ctx.bezierCurveTo(25.8, 33.4, 32, 30.8, 38.2, 28.4);
  ctx.stroke();

  ctx.restore();
}

/**
 * Mode 1 (Default): Kinetic Handwritten 'A' Matrix + Scroll Momentum & Tap Shockwaves
 */
function KineticMonogramCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: -1000, y: -1000, active: false });
  const burstsRef = useRef<BurstWave[]>([]);
  const scrollRef = useRef({ y: 0, velocity: 0 });
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let time = 0;
    scrollRef.current.y = window.scrollY;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
    };
    resize();

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    const onPointerDown = (e: PointerEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
      burstsRef.current.push({ x: e.clientX, y: e.clientY, radius: 14, alpha: 0.95 });
      if (burstsRef.current.length > 5) burstsRef.current.shift();
    };
    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };
    const onScroll = () => {
      const curr = window.scrollY;
      const delta = curr - scrollRef.current.y;
      scrollRef.current.y = curr;
      scrollRef.current.velocity = Math.max(-32, Math.min(32, delta * 0.75));
    };

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      const styles = getComputedStyle(document.documentElement);
      const accent = styles.getPropertyValue("--accent-orange").trim() || "#F59563";
      const border = styles.getPropertyValue("--border-subtle").trim() || "#E8E5DF";
      const ink = styles.getPropertyValue("--text-secondary").trim() || "#454747";

      scrollRef.current.velocity *= 0.9;
      const spacing = w < 640 ? 74 : 92;
      const yShift = (scrollRef.current.y * 0.28) % spacing;

      burstsRef.current = burstsRef.current
        .map((b) => ({ ...b, radius: b.radius + 9.5, alpha: b.alpha * 0.955 }))
        .filter((b) => b.alpha > 0.04);

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      const px = pointerRef.current.x;
      const py = pointerRef.current.y;
      const vel = scrollRef.current.velocity;

      for (let gx = spacing * 0.5; gx < w + spacing; gx += spacing) {
        const colIdx = Math.round(gx / spacing);
        const staggerY = (colIdx % 2) * (spacing * 0.5);

        for (let gy = -spacing + staggerY; gy < h + spacing; gy += spacing) {
          const x = gx + Math.sin(time * 0.8 + gy * 0.01) * 4;
          const y = gy - yShift;

          const wave = Math.sin(x * 0.006 + time * 1.1) * Math.cos(y * 0.006 - time * 0.9);
          const dx = px - x;
          const dy = py - y;
          const dist = Math.hypot(dx, dy);
          const pointerInf = pointerRef.current.active ? Math.max(0, 1 - dist / 260) : 0;

          let burstInf = 0;
          for (const b of burstsRef.current) {
            const bDist = Math.hypot(x - b.x, y - b.y);
            const band = Math.max(0, 1 - Math.abs(bDist - b.radius) / 95);
            if (band * b.alpha > burstInf) burstInf = band * b.alpha;
          }

          const scrollInf = Math.min(1, Math.abs(vel) / 22);
          const energy = Math.min(1, pointerInf + burstInf + scrollInf * 0.55);

          const baseRot = wave * 0.22 + vel * 0.016;
          const pointerRot = pointerRef.current.active ? (dx / 260) * 0.45 * pointerInf : 0;
          const rotation = baseRot + pointerRot;

          const glyphSize = 20 + energy * 16 + Math.abs(wave) * 3;
          ctx.strokeStyle = energy > 0.2 ? accent : Math.abs(wave) > 0.55 ? ink : border;
          ctx.globalAlpha = energy > 0.2 ? 0.35 + energy * 0.55 : 0.24;
          ctx.lineWidth = energy > 0.2 ? 2.1 : 1.35;

          drawHandwrittenA(ctx, x, y, glyphSize, rotation);
        }
      }

      for (const b of burstsRef.current) {
        ctx.strokeStyle = accent;
        ctx.globalAlpha = b.alpha * 0.45;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (pointerRef.current.active) {
        const grad = ctx.createRadialGradient(px, py, 0, px, py, 240);
        grad.addColorStop(0, `${accent}1e`);
        grad.addColorStop(1, "transparent");
        ctx.globalAlpha = 1;
        ctx.fillStyle = grad;
        ctx.fillRect(px - 240, py - 240, 480, 480);
      }

      ctx.restore();
      if (!reducedMotion) {
        time += 0.02;
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className="h-full w-full" />;
}

/**
 * Mode 2: Flowing Topographic Wave Ribbons (scroll-surge + pointer deflection)
 */
function KineticWavesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: -1000, y: -1000, active: false });
  const scrollRef = useRef({ y: 0, phase: 0, velocity: 0 });
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let time = 0;
    scrollRef.current.y = window.scrollY;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
    };
    resize();

    const onPointer = (e: PointerEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    const onLeave = () => {
      pointerRef.current.active = false;
    };
    const onScroll = () => {
      const curr = window.scrollY;
      const delta = curr - scrollRef.current.y;
      scrollRef.current.y = curr;
      scrollRef.current.phase += delta * 0.008;
      scrollRef.current.velocity = Math.min(30, Math.abs(delta) * 0.7);
    };

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      const styles = getComputedStyle(document.documentElement);
      const accent = styles.getPropertyValue("--accent-orange").trim() || "#F59563";
      const border = styles.getPropertyValue("--border-subtle").trim() || "#E8E5DF";
      const ink = styles.getPropertyValue("--text-secondary").trim() || "#454747";

      scrollRef.current.velocity *= 0.91;
      const lines = w < 640 ? 7 : 10;
      const stepX = w < 640 ? 22 : 18;
      const px = pointerRef.current.x;
      const py = pointerRef.current.y;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < lines; i++) {
        const ratio = i / (lines - 1);
        const baseY = h * (0.14 + ratio * 0.72);
        const amp = 18 + ratio * 20 + scrollRef.current.velocity * 1.1;
        const freq = 0.0032 + ratio * 0.0014;
        const phase = time * (0.65 + ratio * 0.25) + scrollRef.current.phase + i * 0.75;

        ctx.beginPath();
        for (let x = 0; x <= w + stepX; x += stepX) {
          let y =
            baseY +
            Math.sin(x * freq + phase) * amp +
            Math.cos(x * freq * 0.55 - phase * 0.8) * (amp * 0.45);

          if (pointerRef.current.active) {
            const dist = Math.hypot(x - px, y - py);
            if (dist < 240) {
              const force = Math.pow(1 - dist / 240, 2);
              const dir = y >= py ? 1 : -1;
              y += dir * force * 42;
            }
          }

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const isHeroRibbon = i === 3 || i === 6;
        ctx.strokeStyle = isHeroRibbon ? accent : i % 2 === 0 ? ink : border;
        ctx.globalAlpha = isHeroRibbon ? 0.34 : 0.26;
        ctx.lineWidth = isHeroRibbon ? 1.8 : 1.1;
        ctx.stroke();
      }

      ctx.restore();
      if (!reducedMotion) {
        time += 0.018;
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className="h-full w-full" />;
}

/**
 * Mode 3: Orbital Parallax Constellation Network (depth-linked scroll + magnetic connections)
 */
function OrbitsConstellationCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: -1000, y: -1000, active: false });
  const scrollRef = useRef({ lastY: 0, deltaY: 0 });
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    scrollRef.current.lastY = window.scrollY;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
    };
    resize();

    const count = window.innerWidth < 640 ? 28 : 48;
    const nodes = Array.from({ length: count }, (_, i) => ({
      x: ((i * 193) % 100) / 100 * window.innerWidth,
      y: ((i * 317) % 100) / 100 * window.innerHeight,
      vx: (((i % 7) - 3) || 1) * 0.18,
      vy: (((i % 5) - 2) || -1) * 0.16,
      depth: 0.25 + (i % 4) * 0.22,
      accent: i % 4 === 0,
      r: 1.8 + (i % 3) * 0.9,
    }));

    const onPointer = (e: PointerEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    const onLeave = () => {
      pointerRef.current.active = false;
    };
    const onScroll = () => {
      const curr = window.scrollY;
      scrollRef.current.deltaY += curr - scrollRef.current.lastY;
      scrollRef.current.lastY = curr;
    };

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      const styles = getComputedStyle(document.documentElement);
      const accent = styles.getPropertyValue("--accent-orange").trim() || "#F59563";
      const ink = styles.getPropertyValue("--text-secondary").trim() || "#454747";
      const border = styles.getPropertyValue("--border-subtle").trim() || "#E8E5DF";

      const dyStep = scrollRef.current.deltaY * 0.35;
      scrollRef.current.deltaY *= 0.72;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      for (const n of nodes) {
        if (!reducedMotion) {
          n.x += n.vx;
          n.y += n.vy - dyStep * n.depth;
        }
        if (n.x < -20) n.x = w + 20;
        if (n.x > w + 20) n.x = -20;
        if (n.y < -20) n.y = h + 20;
        if (n.y > h + 20) n.y = -20;
      }

      const maxDist = w < 640 ? 125 : 165;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * 0.32;
            ctx.strokeStyle = a.accent || b.accent ? accent : border;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (pointerRef.current.active) {
          const pd = Math.hypot(a.x - pointerRef.current.x, a.y - pointerRef.current.y);
          if (pd < 210) {
            ctx.strokeStyle = accent;
            ctx.globalAlpha = (1 - pd / 210) * 0.55;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointerRef.current.x, pointerRef.current.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = a.accent ? accent : ink;
        ctx.globalAlpha = a.accent ? 0.65 : 0.32;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className="h-full w-full" />;
}

/**
 * Scroll-reactive oversized sculptural 'A' backdrop silhouette that traces & tilts as the user scrolls
 */
function ScrollSculpturalAWatermark() {
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();

  const stemLength = useTransform(scrollYProgress, [0, 0.45], [0.22, 1]);
  const legLength = useTransform(scrollYProgress, [0.1, 0.72], [0.2, 1]);
  const crossLength = useTransform(scrollYProgress, [0.3, 0.95], [0.12, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-8, 12]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1.06, 0.96]);
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "8%"]);

  return (
    <motion.div
      style={reducedMotion ? undefined : { rotate, scale, y }}
      className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.075]"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="h-[68vh] w-[68vh] max-h-[680px] max-w-[680px] text-[var(--accent-orange)]"
      >
        <motion.path
          d="M24.5 10.5 C25.2 20.5 25.8 31 26.2 42"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          style={reducedMotion ? undefined : { pathLength: stemLength }}
        />
        <motion.path
          d="M24.5 10.5 C31.5 23.5 39 38.5 46.5 53.5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          style={reducedMotion ? undefined : { pathLength: legLength }}
        />
        <motion.path
          d="M19.5 36.2 C25.8 33.4 32 30.8 38.2 28.4"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          style={reducedMotion ? undefined : { pathLength: crossLength }}
        />
      </svg>
    </motion.div>
  );
}

export function InteractivePageAtmosphere() {
  const { mode, setMode, ripple } = useAtmosphere();
  const reducedMotion = usePrefersReducedMotion();
  const [showModeToast, setShowModeToast] = useState(false);

  useEffect(() => {
    if (!ripple) return;
    setShowModeToast(true);
    const t = window.setTimeout(() => setShowModeToast(false), 1200);
    return () => window.clearTimeout(t);
  }, [ripple]);

  const activeMeta = MODES.find((m) => m.id === mode) ?? MODES[0];

  const revealInitial = reducedMotion
    ? { opacity: 0 }
    : {
        opacity: 0.4,
        clipPath: ripple
          ? `circle(0px at ${ripple.x}px ${ripple.y}px)`
          : "circle(0% at 90% 90%)",
      };

  const revealAnimate = {
    opacity: 1,
    clipPath: ripple
      ? `circle(155vmax at ${ripple.x}px ${ripple.y}px)`
      : "circle(155% at 50% 50%)",
  };

  return (
    <>
      {/* Full-Viewport Dynamic Non-Blocking Background Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <AnimatePresence mode="sync">
          {mode === "kinetic" && (
            <motion.div
              key="kinetic-bg"
              initial={revealInitial}
              animate={revealAnimate}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <ScrollSculpturalAWatermark />
              <KineticMonogramCanvas />
            </motion.div>
          )}

          {mode === "editorial" && (
            <motion.div
              key="editorial-bg"
              initial={revealInitial}
              animate={revealAnimate}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <KineticWavesCanvas />
            </motion.div>
          )}

          {mode === "blueprint" && (
            <motion.div
              key="blueprint-bg"
              initial={revealInitial}
              animate={revealAnimate}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <OrbitsConstellationCanvas />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Expanding Shockwave Pulse Ring on Mode Toggle */}
        <AnimatePresence>
          {ripple && !reducedMotion && (
            <motion.span
              key={`outer-${ripple.id}`}
              initial={{ scale: 0.2, opacity: 0.6 }}
              animate={{ scale: 22, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              style={{ left: ripple.x, top: ripple.y }}
              className="absolute h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--accent-orange)]"
            />
          )}
        </AnimatePresence>
      </div>

      {/* Floating Vertical Whole-Page Interactive Design Toggle Dock */}
      <div className="fixed bottom-4 right-3 z-40 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
        <AnimatePresence>
          {showModeToast && (
            <motion.div
              initial={{ opacity: 0, x: 10, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 10, scale: 0.92 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              className="pointer-events-none rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-primary)] shadow-sm backdrop-blur-md"
            >
              Mode · <span className="text-[var(--accent-orange)]">{activeMeta.label}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <div
          role="group"
          aria-label="Whole page background design mode"
          className="flex flex-col items-stretch gap-1 rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 p-1.5 shadow-capsule backdrop-blur-md"
        >
          {MODES.map((item) => {
            const Icon = item.icon;
            const active = mode === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileHover={reducedMotion ? undefined : { scale: 1.04 }}
                whileTap={reducedMotion ? undefined : { scale: 0.94 }}
                onClick={(e) =>
                  setMode(item.id, { x: e.clientX, y: e.clientY })
                }
                aria-pressed={active}
                title={`${item.label} — ${item.hint}`}
                className={cn(
                  "relative inline-flex h-9 w-9 touch-manipulation items-center justify-center gap-2 rounded-2xl text-xs font-semibold transition-colors sm:h-auto sm:w-full sm:justify-start sm:px-3 sm:py-2",
                  active
                    ? "text-[#141819]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="atmosphereModePill"
                    transition={{ type: "spring", stiffness: 440, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-2xl bg-[var(--accent-orange)] shadow-sm"
                  />
                )}
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden sm:inline">{item.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </>
  );
}
