"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";

export interface GalleryScreenshot {
  src: string;
  title: string;
  caption: string;
  device?: "desktop" | "mobile";
}

interface ScreenshotGalleryProps {
  screenshots: GalleryScreenshot[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function ScreenshotGallery({
  screenshots,
  activeIndex,
  onClose,
  onChangeIndex,
}: ScreenshotGalleryProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ active: boolean; startX: number; startY: number; origX: number; origY: number }>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });
  const touchStartX = useRef<number | null>(null);

  const isOpen = activeIndex !== null && screenshots[activeIndex] !== undefined;
  const current = isOpen && activeIndex !== null ? screenshots[activeIndex] : null;

  const resetTransform = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const goPrev = useCallback(() => {
    if (activeIndex === null || screenshots.length === 0) return;
    resetTransform();
    onChangeIndex((activeIndex - 1 + screenshots.length) % screenshots.length);
  }, [activeIndex, screenshots.length, onChangeIndex, resetTransform]);

  const goNext = useCallback(() => {
    if (activeIndex === null || screenshots.length === 0) return;
    resetTransform();
    onChangeIndex((activeIndex + 1) % screenshots.length);
  }, [activeIndex, screenshots.length, onChangeIndex, resetTransform]);

  useEffect(() => {
    if (!isOpen) return;
    resetTransform();
  }, [activeIndex, isOpen, resetTransform]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
      else if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(2.75, Number((z + 0.5).toFixed(2))));
      else if (e.key === "-") {
        setZoom((z) => {
          const next = Math.max(1, Number((z - 0.5).toFixed(2)));
          if (next === 1) setPan({ x: 0, y: 0 });
          return next;
        });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose, goPrev, goNext]);

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Screenshot preview: ${current.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[110] flex flex-col bg-[#0F1113]/95 text-white backdrop-blur-md"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6">
            <div className="min-w-0">
              <p className="truncate font-editorial text-lg font-semibold text-white">
                {current.title}
              </p>
              <p className="truncate text-xs text-white/65">{current.caption}</p>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <span className="hidden rounded-full border border-white/15 px-3 py-1 font-mono text-xs text-white/80 sm:inline-block">
                {activeIndex + 1} / {screenshots.length}
              </span>

              <button
                type="button"
                onClick={() => {
                  setZoom((z) => {
                    const next = Math.max(1, Number((z - 0.5).toFixed(2)));
                    if (next === 1) setPan({ x: 0, y: 0 });
                    return next;
                  });
                }}
                disabled={zoom <= 1}
                aria-label="Zoom out"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15 disabled:opacity-35"
              >
                <ZoomOut className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.75, Number((z + 0.5).toFixed(2))))}
                disabled={zoom >= 2.75}
                aria-label="Zoom in"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15 disabled:opacity-35"
              >
                <ZoomIn className="h-4 w-4" />
              </button>

              {zoom > 1 && (
                <button
                  type="button"
                  onClick={resetTransform}
                  aria-label="Reset zoom"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F59563] text-[#141819] transition-transform hover:scale-105"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Main Interactive Viewport */}
          <div
            onTouchStart={(e) => {
              if (zoom === 1 && e.touches.length === 1) {
                touchStartX.current = e.touches[0].clientX;
              }
            }}
            onTouchEnd={(e) => {
              if (zoom === 1 && touchStartX.current !== null && e.changedTouches.length === 1) {
                const dx = e.changedTouches[0].clientX - touchStartX.current;
                if (dx > 50) goPrev();
                else if (dx < -50) goNext();
              }
              touchStartX.current = null;
            }}
            onPointerDown={(e) => {
              if (zoom <= 1) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              dragRef.current = {
                active: true,
                startX: e.clientX,
                startY: e.clientY,
                origX: pan.x,
                origY: pan.y,
              };
            }}
            onPointerMove={(e) => {
              if (!dragRef.current.active || zoom <= 1) return;
              setPan({
                x: dragRef.current.origX + (e.clientX - dragRef.current.startX),
                y: dragRef.current.origY + (e.clientY - dragRef.current.startY),
              });
            }}
            onPointerUp={() => {
              dragRef.current.active = false;
            }}
            onDoubleClick={() => {
              if (zoom > 1) resetTransform();
              else setZoom(1.85);
            }}
            className={`relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-10 ${
              zoom > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"
            }`}
          >
            <div
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                transition: dragRef.current.active ? "none" : "transform 0.25s cubic-bezier(0.22,1,0.36,1)",
              }}
              className="relative h-full w-full max-w-6xl"
            >
              <Image
                src={current.src}
                alt={current.title}
                fill
                quality={95}
                sizes="100vw"
                className="select-none object-contain"
                draggable={false}
              />
            </div>

            {/* Prev / Next Navigation Arrows */}
            {screenshots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  aria-label="Previous screenshot"
                  className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#141819]/75 text-white backdrop-blur-md transition-all hover:scale-105 hover:border-[#F59563] sm:left-6"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  aria-label="Next screenshot"
                  className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#141819]/75 text-white backdrop-blur-md transition-all hover:scale-105 hover:border-[#F59563] sm:right-6"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail Strip */}
          {screenshots.length > 1 && (
            <div className="flex items-center justify-center gap-2 overflow-x-auto border-t border-white/10 px-4 py-3">
              {screenshots.map((shot, idx) => (
                <button
                  key={`${shot.src}-${idx}`}
                  type="button"
                  onClick={() => {
                    resetTransform();
                    onChangeIndex(idx);
                  }}
                  aria-label={`View screenshot ${idx + 1}: ${shot.title}`}
                  className={`relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                    idx === activeIndex
                      ? "border-[#F59563] opacity-100"
                      : "border-transparent opacity-50 hover:opacity-85"
                  }`}
                >
                  <Image
                    src={shot.src}
                    alt={shot.title}
                    fill
                    sizes="80px"
                    className="object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
