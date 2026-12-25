"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Mail, Menu, Moon, Sun, X } from "lucide-react";
import { profileConfig } from "@/data/profile";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { BrandLogoMark } from "@/components/ui/BrandLogoMark";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/", sectionId: "home" },
  { label: "Work", href: "/#work", sectionId: "work" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Playground", href: "/playground", sectionId: null },
] as const;

export function FloatingNavbar() {
  const pathname = usePathname();
  const { theme, mounted, toggleTheme } = useTheme();
  const { scrollToTop, scrollToElement } = useSmoothScroll();
  const { scrollDirection, isScrolled } = useScrollDirection();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoHovered, setLogoHovered] = useState(false);
  const [logoReplayKey, setLogoReplayKey] = useState(0);
  const [activeHomeSection, setActiveHomeSection] = useState<"home" | "work" | "about">("home");

  const isCompact = isScrolled && scrollDirection === "down" && !mobileOpen;

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") return;

    const updateActiveSection = () => {
      const workEl = document.getElementById("work");
      const aboutEl = document.getElementById("about");
      const triggerY = window.innerHeight * 0.36;

      if (aboutEl && aboutEl.getBoundingClientRect().top <= triggerY) {
        setActiveHomeSection("about");
      } else if (workEl && workEl.getBoundingClientRect().top <= triggerY) {
        setActiveHomeSection("work");
      } else {
        setActiveHomeSection("home");
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: "home" | "work" | "about" | null
  ) => {
    setMobileOpen(false);
    if (pathname === "/" && sectionId) {
      e.preventDefault();
      if (sectionId === "home") {
        scrollToTop();
      } else {
        scrollToElement(`#${sectionId}`, -84);
      }
    }
  };

  const handleLogoClick = () => {
    if (pathname === "/") {
      scrollToTop();
    }
  };

  const isActive = (item: (typeof NAV_LINKS)[number]) => {
    if (pathname === "/") {
      return item.sectionId === activeHomeSection;
    }
    if (item.href === "/playground") {
      return pathname === "/playground" || pathname.startsWith("/playground/");
    }
    if (item.sectionId === "work") {
      return pathname === "/work" || pathname.startsWith("/work/");
    }
    if (item.sectionId === "about") {
      return pathname === "/about" || pathname.startsWith("/about/");
    }
    return false;
  };

  return (
    <header className="pointer-events-none fixed left-0 right-0 top-4 z-50 flex flex-col items-center px-3 sm:top-5 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className={cn(
          "pointer-events-auto relative flex max-w-[calc(100vw-24px)] items-center justify-between gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 shadow-capsule backdrop-blur-md transition-colors duration-200",
          isCompact
            ? "w-full max-w-[680px] px-2 py-1.5 sm:px-2.5 md:w-auto md:gap-2"
            : "w-full max-w-[820px] px-2.5 py-2 sm:px-3 md:w-auto md:gap-4"
        )}
      >
        {/* Left: Interactive Handwritten Monogram Logo + Availability indicator */}
        <Link
          href="/"
          onClick={handleLogoClick}
          onMouseEnter={() => {
            setLogoHovered(true);
            setLogoReplayKey((k) => k + 1);
          }}
          onMouseLeave={() => setLogoHovered(false)}
          className="group relative flex touch-manipulation items-center gap-2.5 rounded-full py-0.5 pl-0.5 pr-2 focus-visible:outline-none"
          aria-label={`${profileConfig.name} — Home`}
        >
          <motion.div
            whileHover={{ scale: 1.15, rotate: -5 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: "spring", stiffness: 460, damping: 20 }}
            className={cn(
              "relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-200",
              logoHovered
                ? "border-[var(--accent-orange)] bg-[var(--accent-orange)] text-[#141819] shadow-[0_6px_18px_-4px_rgba(245,149,99,0.75)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)]"
            )}
          >
            {profileConfig.avatarImage ? (
              <Image
                src={profileConfig.avatarImage}
                alt={profileConfig.name}
                width={36}
                height={36}
                className="h-full w-full rounded-full object-cover"
              />
            ) : (
              <BrandLogoMark
                className="h-6 w-6"
                strokeWidth={4.2}
                animate={logoHovered}
                replayKey={logoReplayKey}
              />
            )}
          </motion.div>
          {profileConfig.isAvailable && (
            <span
              className="relative flex h-2.5 w-2.5 shrink-0"
              title={profileConfig.availability}
            >
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-green)] opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent-green)] ring-2 ring-[var(--bg-card)]" />
            </span>
          )}
          <span className="hidden text-sm font-semibold tracking-tight text-[var(--text-primary)] sm:inline md:hidden">
            {profileConfig.shortName}
          </span>
        </Link>

        {/* Center: Desktop Nav Links (Hover spring animation, no slide transition) */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const active = isActive(item);
            return (
              <li key={item.href}>
                <motion.div
                  whileHover={{ y: -2, scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 420, damping: 22 }}
                >
                  <Link
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.sectionId)}
                    style={{ fontSize: "var(--text-nav)" }}
                    className={cn(
                      "group relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-medium transition-all duration-200",
                      active
                        ? "bg-[var(--accent-orange)] text-[#141819] shadow-sm"
                        : "text-[var(--text-secondary)] hover:bg-[var(--accent-soft)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    <span className="relative z-10">{item.label}</span>
                    {!active && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 scale-0 rounded-full bg-[var(--accent-orange)] transition-transform duration-200 group-hover:scale-100"
                      />
                    )}
                  </Link>
                </motion.div>
              </li>
            );
          })}
        </ul>

        {/* Right: Theme toggle + Magnetic CTA + Mobile menu button */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
            className="flex h-9 w-9 touch-manipulation items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] transition-transform duration-200 hover:scale-105 hover:border-[var(--accent-orange)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mounted && theme === "dark" ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="h-4 w-4 text-[var(--accent-orange)]" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 90, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -90, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="h-4 w-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <MagneticButton
            href="/contact"
            className={cn(
              "rounded-full bg-[var(--bg-button)] text-sm font-medium text-[var(--bg-primary)] shadow-sm transition-all hover:bg-[var(--accent-orange)] hover:text-[#141819]",
              isCompact ? "px-3.5 py-2" : "px-4 py-2"
            )}
          >
            <Mail className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Let&apos;s Talk</span>
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-9 w-9 touch-manipulation items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile expandable navigation capsule */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="pointer-events-auto mt-2.5 max-h-[calc(100dvh-92px)] w-full max-w-[420px] overflow-y-auto rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)]/95 p-3 shadow-capsule backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((item, idx) => {
                const active = isActive(item);
                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                  >
                    <Link
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.sectionId)}
                      className={cn(
                        "flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition-colors",
                        active
                          ? "bg-[var(--accent-orange)] text-[#141819]"
                          : "text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
                      )}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span className="h-2 w-2 rounded-full bg-[#141819]" />
                      )}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
            <div className="mt-2 border-t border-[var(--border-subtle)] pt-2.5">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--bg-button)] px-4 py-3 text-sm font-semibold text-[var(--bg-primary)]"
              >
                <Mail className="h-4 w-4" />
                <span>Let&apos;s Talk — {profileConfig.availability}</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
