"use client";

import React from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ScreenMediaProps {
  src?: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  onInspect?: () => void;
  fallback?: React.ReactNode;
}

function ScreenMedia({
  src,
  alt,
  sizes = "(max-width: 768px) 100vw, 800px",
  priority = false,
  onInspect,
  fallback,
}: ScreenMediaProps) {
  return (
    <div className="group/screen relative h-full w-full overflow-hidden bg-[#111315]">
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top transition-transform duration-700 ease-out group-hover/screen:scale-[1.02]"
        />
      ) : (
        fallback
      )}

      {/* Subtle glass reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.09]"
      />

      {src && onInspect && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onInspect();
          }}
          aria-label={`Enlarge ${alt}`}
          className="touch-manipulation absolute bottom-2.5 right-2.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#141819]/85 px-3 py-1.5 text-[11px] font-medium text-white opacity-95 backdrop-blur-md transition-opacity duration-200 sm:bottom-3 sm:right-3 sm:opacity-0 sm:group-hover/screen:opacity-100 focus-visible:opacity-100"
        >
          <Maximize2 className="h-3 w-3" />
          <span>Zoom</span>
        </button>
      )}
    </div>
  );
}

export function LaptopMockup({
  src,
  alt,
  sizes,
  priority,
  onInspect,
  fallback,
  className,
}: ScreenMediaProps & { className?: string }) {
  return (
    <div className={cn("relative mx-auto w-full max-w-[820px] select-none", className)}>
      {/* Lid / Screen Bezel */}
      <div className="relative rounded-t-[18px] border-[5px] border-[#1D1F22] bg-[#141517] p-[5px] shadow-[0_24px_60px_-15px_rgba(14,22,34,0.35)] sm:rounded-t-[22px] sm:border-[7px]">
        {/* Webcam notch */}
        <div
          aria-hidden="true"
          className="mx-auto mb-1 flex h-2 w-12 items-center justify-center rounded-full bg-[#1D1F22]"
        >
          <span className="h-1 w-1 rounded-full bg-[#3A3F47]" />
        </div>
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-white/10">
          <ScreenMedia
            src={src}
            alt={alt}
            sizes={sizes}
            priority={priority}
            onInspect={onInspect}
            fallback={fallback}
          />
        </div>
      </div>

      {/* Laptop Base */}
      <div className="relative mx-auto h-3 w-[106%] -translate-x-[2.8%] rounded-b-xl border-t border-white/25 bg-gradient-to-b from-[#D9DCE1] via-[#C3C7CE] to-[#9DA3AD] shadow-[0_14px_28px_-10px_rgba(14,22,34,0.45)] dark:from-[#43464B] dark:via-[#2E3136] dark:to-[#1E2024] sm:h-4">
        <div className="mx-auto h-1 w-16 rounded-b-md bg-black/15 dark:bg-white/15" />
      </div>
    </div>
  );
}

export function DesktopMockup({
  src,
  alt,
  sizes,
  priority,
  onInspect,
  fallback,
  className,
}: ScreenMediaProps & { className?: string }) {
  return (
    <div className={cn("relative mx-auto w-full max-w-[920px] select-none", className)}>
      <div className="relative rounded-[20px] border-[8px] border-[#1A1C1F] bg-[#141517] shadow-[0_28px_70px_-18px_rgba(14,22,34,0.34)]">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px]">
          <ScreenMedia
            src={src}
            alt={alt}
            sizes={sizes}
            priority={priority}
            onInspect={onInspect}
            fallback={fallback}
          />
        </div>
      </div>
      {/* Minimal Studio Stand */}
      <div className="mx-auto h-7 w-16 bg-gradient-to-b from-[#B6BCC4] to-[#D7DCE2] dark:from-[#2C2E33] dark:to-[#3E4148]" />
      <div className="mx-auto h-1.5 w-36 rounded-full bg-[#B0B6BE] shadow-md dark:bg-[#3A3D43]" />
    </div>
  );
}

export function BrowserMockup({
  src,
  alt,
  urlLabel = "app.preview",
  sizes,
  priority,
  onInspect,
  fallback,
  className,
}: ScreenMediaProps & { urlLabel?: string; className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[20px] border border-black/10 bg-white shadow-[0_24px_60px_-18px_rgba(20,24,25,0.24)] dark:border-white/10 dark:bg-[#1E2022]",
        className
      )}
    >
      {/* Browser Top Chrome */}
      <div className="flex items-center justify-between border-b border-black/10 bg-[#F7F6F2] px-4 py-2.5 dark:border-white/10 dark:bg-[#25272A]">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
        </div>
        <div className="mx-3 flex-1 truncate rounded-full border border-black/10 bg-white px-3 py-0.5 text-center font-mono text-[10px] text-[#454747] dark:border-white/10 dark:bg-[#1A1C1E] dark:text-[#B5B5B5] sm:max-w-[260px]">
          {urlLabel}
        </div>
        <div className="w-8" />
      </div>

      {/* Viewport */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <ScreenMedia
          src={src}
          alt={alt}
          sizes={sizes}
          priority={priority}
          onInspect={onInspect}
          fallback={fallback}
        />
      </div>
    </div>
  );
}

export function PhoneMockup({
  src,
  alt,
  sizes = "(max-width: 768px) 220px, 260px",
  priority,
  onInspect,
  fallback,
  className,
}: ScreenMediaProps & { className?: string }) {
  return (
    <div
      className={cn(
        "relative select-none rounded-[34px] border-[5px] border-[#1A1C1E] bg-[#0D0E10] p-1.5 shadow-[0_26px_55px_-14px_rgba(10,12,16,0.48)] ring-1 ring-white/15",
        className
      )}
    >
      {/* Dynamic Island / Speaker */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-3 z-20 h-3.5 w-16 -translate-x-1/2 rounded-full bg-[#0A0B0D] ring-1 ring-white/10"
      />
      <div className="relative aspect-[390/844] w-full overflow-hidden rounded-[26px] bg-[#141618]">
        <ScreenMedia
          src={src}
          alt={alt}
          sizes={sizes}
          priority={priority}
          onInspect={onInspect}
          fallback={fallback}
        />
      </div>
    </div>
  );
}

export function TabletMockup({
  src,
  alt,
  sizes,
  priority,
  onInspect,
  fallback,
  className,
}: ScreenMediaProps & { className?: string }) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[540px] select-none rounded-[28px] border-[8px] border-[#1A1C1F] bg-[#111214] p-1.5 shadow-[0_24px_60px_-16px_rgba(14,22,34,0.34)]",
        className
      )}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[18px]">
        <ScreenMedia
          src={src}
          alt={alt}
          sizes={sizes}
          priority={priority}
          onInspect={onInspect}
          fallback={fallback}
        />
      </div>
    </div>
  );
}

export function FloatingScreenshot({
  src,
  alt,
  caption,
  aspect = "aspect-[16/10]",
  onInspect,
  className,
}: {
  src: string;
  alt: string;
  caption?: string;
  aspect?: string;
  onInspect?: () => void;
  className?: string;
}) {
  return (
    <figure className={cn("group space-y-2.5", className)}>
      <div
        onClick={onInspect}
        role={onInspect ? "button" : undefined}
        tabIndex={onInspect ? 0 : undefined}
        onKeyDown={
          onInspect
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onInspect();
                }
              }
            : undefined
        }
        className={cn(
          "relative overflow-hidden rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[0_22px_50px_-18px_rgba(20,24,25,0.2)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_28px_60px_-18px_rgba(20,24,25,0.28)]",
          onInspect && "cursor-zoom-in",
          aspect
        )}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 900px"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.018]"
        />
        {onInspect && (
          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#141819]/80 px-3 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
            <Maximize2 className="h-3 w-3" />
            <span>Preview</span>
          </span>
        )}
      </div>
      {caption && (
        <figcaption className="px-1 font-mono text-xs text-[var(--text-secondary)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
