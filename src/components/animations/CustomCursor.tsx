"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useIsTouchDevice, usePrefersReducedMotion } from "@/hooks/useMediaQuery";

type CursorMode = "default" | "pointer" | "project" | "canvas";

export function CustomCursor() {
  const isTouch = useIsTouchDevice();
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [label, setLabel] = useState("View Project ↗");

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 460, damping: 36, mass: 0.45 });
  const springY = useSpring(cursorY, { stiffness: 460, damping: 36, mass: 0.45 });

  useEffect(() => {
    if (isTouch || reducedMotion) return;

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const canvasZone = target.closest("[data-cursor='canvas']");
      if (canvasZone) {
        setMode("canvas");
        return;
      }

      const zoomZone = target.closest("[aria-label^='Enlarge']");
      if (zoomZone) {
        setMode("pointer");
        return;
      }

      const projectZone = target.closest("[data-cursor='project']") as HTMLElement | null;
      if (projectZone) {
        setLabel(projectZone.dataset.cursorLabel || "View Project ↗");
        setMode("project");
        return;
      }

      const interactive = target.closest("a, button, [role='button'], input, textarea, select");
      if (interactive) {
        setMode("pointer");
        return;
      }

      setMode("default");
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [isTouch, reducedMotion, cursorX, cursorY, visible]);

  if (isTouch || reducedMotion || !visible || mode === "canvas") {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2"
      style={{ x: springX, y: springY }}
    >
      {mode === "project" ? (
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.4, opacity: 0 }}
          transition={{ type: "spring", stiffness: 380, damping: 26 }}
          className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#141819] bg-[var(--accent-orange)] p-2 text-center text-[11px] font-bold leading-tight tracking-wide text-[#141819] shadow-sticker"
        >
          <span>{label}</span>
        </motion.div>
      ) : mode === "pointer" ? (
        <motion.div
          animate={{ scale: 1.5, opacity: 0.45 }}
          transition={{ duration: 0.18 }}
          className="h-5 w-5 rounded-full border border-[var(--accent-orange)] bg-[var(--accent-soft)]"
        />
      ) : (
        <motion.div
          animate={{ scale: 1, opacity: 0.7 }}
          transition={{ duration: 0.15 }}
          className="h-2.5 w-2.5 rounded-full bg-[var(--accent-orange)]"
        />
      )}
    </motion.div>
  );
}
