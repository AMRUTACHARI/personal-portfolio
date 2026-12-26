"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { profileConfig } from "@/data/profile";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { formatIndiaTime } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

export function EditorialFooter() {
  const { scrollToTop } = useSmoothScroll();
  const reducedMotion = usePrefersReducedMotion();
  const [wordIdx, setWordIdx] = useState(0);
  const [indiaTime, setIndiaTime] = useState("--:--:--");
  const [signatureReplayKey, setSignatureReplayKey] = useState(0);

  const words = profileConfig.footerRotatingWords;
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const update = () => setIndiaTime(formatIndiaTime());
    update();
    const t = window.setInterval(update, 1000);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      setWordIdx((prev) => (prev + 1) % words.length);
    }, 2400);
    return () => window.clearInterval(interval);
  }, [reducedMotion, words.length]);

  return (
    <footer className="relative z-10 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 px-4 pb-10 pt-16 backdrop-blur-[2px] sm:px-8 sm:pt-24">
      <div className="mx-auto max-w-6xl">
        {/* Top Editorial CTA Banner */}
        <div className="flex flex-col justify-between gap-8 border-b border-[var(--border-subtle)] pb-14 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1 text-xs font-medium text-[var(--text-secondary)]">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-green)]" />
              <span>{profileConfig.availability}</span>
            </div>

            <h2 className="text-section font-editorial font-semibold text-[var(--text-primary)]">
              Let&apos;s{" "}
              <span className="inline-block min-w-[4.5ch] text-[var(--accent-orange)]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={words[wordIdx]}
                    initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="inline-block italic"
                  >
                    {words[wordIdx]}
                  </motion.span>
                </AnimatePresence>
              </span>{" "}
              something meaningful.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton
              href="/contact"
              className="rounded-full bg-[var(--bg-button)] px-6 py-3.5 text-sm font-semibold text-[var(--bg-primary)] hover:bg-[var(--accent-orange)] hover:text-[#141819]"
            >
              <Mail className="h-4 w-4" />
              <span>Start a Conversation</span>
            </MagneticButton>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-all hover:-translate-y-1 hover:border-[var(--accent-orange)]"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Navigation & Social Columns */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 md:grid-cols-12">
          {/* Interactive Signature */}
          <div className="md:col-span-5">
            <p className="font-editorial text-2xl font-semibold text-[var(--text-primary)]">
              {profileConfig.name}
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {profileConfig.title} · {profileConfig.education}
            </p>

            {/* Authentic Animated Handwritten Signature */}
            <div className="mt-4">
              <button
                type="button"
                onClick={() => setSignatureReplayKey((k) => k + 1)}
                onMouseEnter={() => setSignatureReplayKey((k) => k + 1)}
                aria-label="Amrut Achari handwritten signature — click or hover to replay"
                title="Replay signature"
                className="group/sig inline-flex flex-col items-start rounded-2xl py-1 text-left focus-visible:outline-none"
              >
                <svg
                  key={signatureReplayKey}
                  viewBox="175 40 630 530"
                  fill="none"
                  className="h-auto w-[195px] text-[var(--accent-orange)] transition-transform duration-300 group-hover/sig:scale-[1.02] sm:w-[225px]"
                >
                  {/* 1. Capital A (Amrut) */}
                  <motion.path
                    d="M 192 466 C 214 375, 256 205, 312 55 C 316 55, 315 245, 334 552"
                    stroke="currentColor"
                    strokeWidth="7.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={reducedMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.2 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                  />
                  {/* 2. Crossbar + mrut */}
                  <motion.path
                    d="M 216 405 C 275 362, 326 334, 368 316 C 366 334, 362 348, 362 355 C 367 332, 376 318, 383 318 C 388 318, 385 338, 385 344 C 392 326, 401 316, 407 316 C 412 316, 410 335, 411 341 C 419 325, 427 314, 434 316 C 439 318, 438 335, 444 336 C 452 337, 463 316, 468 308 C 470 322, 474 328, 480 326 C 488 322, 496 306, 501 296 C 503 310, 507 318, 514 315 C 524 310, 536 288, 542 272 C 542 294, 546 313, 558 310"
                    stroke="currentColor"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={reducedMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
                  />
                  {/* 3. Capital A (Achari) */}
                  <motion.path
                    d="M 468 252 C 472 208, 510 112, 548 76 C 566 64, 578 120, 584 220 C 588 305, 588 370, 586 412"
                    stroke="currentColor"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={reducedMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: 1.32, ease: [0.22, 1, 0.36, 1] }}
                  />
                  {/* 4. Second crossbar + chari */}
                  <motion.path
                    d="M 538 324 C 570 298, 602 272, 624 256 C 614 268, 613 285, 622 287 C 632 288, 648 252, 654 222 C 657 200, 656 182, 655 182 C 653 205, 651 245, 653 264 C 660 245, 672 232, 679 235 C 685 238, 683 255, 690 256 C 698 256, 706 234, 715 232 C 722 230, 718 248, 708 256 C 700 262, 696 250, 703 242 C 710 234, 723 230, 726 244 C 728 256, 736 246, 744 230 C 748 242, 754 246, 762 232 C 768 220, 774 218, 773 232 C 772 246, 779 245, 787 238"
                    stroke="currentColor"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={reducedMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.78, delay: 1.78, ease: [0.22, 1, 0.36, 1] }}
                  />
                  {/* 5. Dot over i */}
                  <motion.path
                    d="M 751 192 C 751 178, 767 170, 776 175 C 781 179, 767 190, 751 192 Z"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={reducedMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.28, delay: 2.5, ease: "easeOut" }}
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Pages */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
              Navigation
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                { label: "Home", href: "/#home" },
                { label: "Work", href: "/#work" },
                { label: "About", href: "/#about" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1 text-[var(--text-primary)] transition-colors hover:text-[var(--accent-orange)]"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials & Local Time */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
              Connect &amp; Local Time
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${profileConfig.email}`}
                  className="inline-flex items-center gap-1 text-[var(--text-primary)] hover:text-[var(--accent-orange)]"
                >
                  <span>{profileConfig.email}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              {profileConfig.socials.github.configured ? (
                <li>
                  <a
                    href={profileConfig.socials.github.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--text-primary)] hover:text-[var(--accent-orange)]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              ) : (
                <li className="text-xs text-[var(--text-secondary)]">
                  GitHub URL: configure in <code className="font-mono">src/data/profile.ts</code>
                </li>
              )}
              {profileConfig.socials.linkedin.configured ? (
                <li>
                  <a
                    href={profileConfig.socials.linkedin.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--text-primary)] hover:text-[var(--accent-orange)]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              ) : (
                <li className="text-xs text-[var(--text-secondary)]">
                  LinkedIn URL: configure in <code className="font-mono">src/data/profile.ts</code>
                </li>
              )}
            </ul>

            <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                {profileConfig.location} (IST)
              </p>
              <p className="mt-0.5 font-mono text-base font-semibold text-[var(--text-primary)]">
                {indiaTime}
              </p>
            </div>
          </div>
        </div>

        {/* Fiddle-inspired 1px Horizon Rule with Centered Pill */}
        <div className="relative flex items-center justify-center py-4">
          <div aria-hidden="true" className="h-px w-full bg-[var(--border-subtle)]" />
          <span className="absolute bg-[var(--bg-secondary)] px-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
            Design–Led Engineering · {profileConfig.location}
          </span>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col items-start justify-between gap-3 pt-4 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center">
          <p>Designed and developed by Amrut Achari.</p>
          <p className="font-mono">&copy; {currentYear} Amrut Achari. Built with creativity.</p>

        </div>
      </div>
    </footer>
  );
}
