"use client";

import React, { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";

const SCROLL_RESTORE_KEY = "amrut-selected-works-scroll";

export function useProjectNavigation() {
  const router = useRouter();
  const pathname = usePathname();
  const [transitionState, setTransitionState] = useState<{
    active: boolean;
    title: string;
    bgColor: string;
  } | null>(null);

  const navigateToProject = useCallback(
    (href: string, opts: { title: string; bgColor: string }) => {
      if (pathname === "/") {
        try {
          window.sessionStorage.setItem(SCROLL_RESTORE_KEY, String(window.scrollY));
        } catch {
          // Ignore storage error
        }
      }

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) {
        router.push(href);
        return;
      }

      type DocWithVT = Document & {
        startViewTransition?: (cb: () => void) => { finished: Promise<void> };
      };
      const doc = document as DocWithVT;

      setTransitionState({ active: true, title: opts.title, bgColor: opts.bgColor });

      window.setTimeout(() => {
        if (doc.startViewTransition) {
          doc.startViewTransition(() => {
            router.push(href);
          });
        } else {
          router.push(href);
        }
      }, 360);
    },
    [pathname, router]
  );

  // Clear transition veil once route finishes changing
  useEffect(() => {
    if (!transitionState?.active) return;
    const t = window.setTimeout(() => setTransitionState(null), 420);
    return () => window.clearTimeout(t);
  }, [pathname, transitionState?.active]);

  return { navigateToProject, transitionState };
}

export function ProjectTransitionOverlay({
  state,
}: {
  state: { active: boolean; title: string; bgColor: string } | null;
}) {
  return (
    <AnimatePresence>
      {state?.active && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ backgroundColor: state.bgColor }}
          className="pointer-events-none fixed inset-0 z-[95] flex items-center justify-center px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#141819]/70 dark:text-[#F7F5EF]/70">
              Opening Case Study
            </span>
            <p className="mt-2 font-editorial text-4xl font-semibold text-[#141819] dark:text-[#F7F5EF] sm:text-6xl">
              {state.title}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function useRestoreHomeScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") return;
    try {
      const saved = window.sessionStorage.getItem(SCROLL_RESTORE_KEY);
      if (!saved) return;
      const y = Number(saved);
      window.sessionStorage.removeItem(SCROLL_RESTORE_KEY);
      if (Number.isFinite(y) && y > 0) {
        window.requestAnimationFrame(() => {
          window.scrollTo({ top: y, behavior: "auto" });
        });
      }
    } catch {
      // Ignore
    }
  }, [pathname]);
}
