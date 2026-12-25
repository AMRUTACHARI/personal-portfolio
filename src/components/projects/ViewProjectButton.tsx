"use client";

import React, { useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useIsTouchDevice, usePrefersReducedMotion } from "@/hooks/useMediaQuery";

interface ViewProjectButtonProps {
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  href?: string;
  label?: string;
  hoverLabel?: string;
  darkSurface?: boolean;
  className?: string;
}

export function ViewProjectButton({
  onClick,
  label = "View Project",
  hoverLabel = "Explore Case",
  darkSurface = false,
  className,
}: ViewProjectButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const isTouch = useIsTouchDevice();
  const reducedMotion = usePrefersReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isTouch || reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setOffset({
      x: (e.clientX - (rect.left + rect.width / 2)) * 0.24,
      y: (e.clientY - (rect.top + rect.height / 2)) * 0.24,
    });
  };

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 360, damping: 22, mass: 0.45 }}
      whileTap={reducedMotion ? undefined : { scale: 0.96 }}
      className={cn(
        "group/btn relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-300",
        darkSurface
          ? "border-white/25 bg-white/10 text-white hover:border-[#D6F65A] hover:bg-[#D6F65A] hover:text-[#141819]"
          : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[#141819] hover:bg-[var(--accent-orange)] hover:text-[#141819]",
        className
      )}
    >
      {/* Dual-line sliding kinetic text */}
      <span className="relative inline-flex h-5 flex-col overflow-hidden leading-5">
        <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-y-full">
          {label}
        </span>
        <span
          aria-hidden="true"
          className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-y-full"
        >
          {hoverLabel}
        </span>
      </span>

      {/* Animated diagonal arrow */}
      <span className="relative flex h-5 w-5 items-center justify-center overflow-hidden">
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
      </span>
    </motion.button>
  );
}
