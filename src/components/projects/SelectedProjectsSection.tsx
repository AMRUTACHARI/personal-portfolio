"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ExternalLink, Github, Layers, List } from "lucide-react";
import { projectsData } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ScreenshotGallery, type GalleryScreenshot } from "@/components/projects/ScreenshotGallery";
import {
  ComingSoonBadge,
  DevelopmentStatus,
} from "@/components/projects/DevelopmentStatus";
import {
  ProjectTransitionOverlay,
  useProjectNavigation,
  useRestoreHomeScroll,
} from "@/components/projects/ProjectTransition";
import { ClipLabel, HairlineReveal } from "@/components/animations/ClipReveal";
import { useIsTouchDevice, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function SelectedProjectsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardsRef = useRef<Array<HTMLDivElement | null>>([]);
  const reducedMotion = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();
  const { navigateToProject, transitionState } = useProjectNavigation();
  useRestoreHomeScroll();

  const [viewMode, setViewMode] = useState<"showcase" | "index">("showcase");
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [hoverPos, setHoverPos] = useState({ x: 0, y: 0 });
  const [galleryShots, setGalleryShots] = useState<GalleryScreenshot[]>([]);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || viewMode !== "showcase") return;

    const ctx = gsap.context(() => {
      // Reassemble "Selected Works" title tokens smoothly from scroll scatter
      const worksTokens = gsap.utils.toArray<HTMLElement>("[data-works-token]");
      const initialOffsets = [
        { x: -18, y: -34, rotate: -7 },
        { x: 18, y: -26, rotate: 6 },
      ];
      worksTokens.forEach((token, idx) => {
        const cfg = initialOffsets[idx % initialOffsets.length];
        gsap.fromTo(
          token,
          { x: cfg.x, y: cfg.y, rotate: cfg.rotate, opacity: 0.2 },
          {
            x: 0,
            y: 0,
            rotate: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: token,
              start: "top 92%",
              end: "top 44%",
              scrub: 0.65,
            },
          }
        );
      });

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        cardsRef.current.forEach((card, index) => {
          if (!card || index === cardsRef.current.length - 1) return;

          const nextCard = cardsRef.current[index + 1];
          if (!nextCard) return;

          gsap.to(card, {
            scale: 0.94,
            opacity: 0.88,
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 85%",
              end: "top 22%",
              scrub: true,
            },
          });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, viewMode]);

  const openScreenshotPreview = (projectSlug: string, src: string) => {
    const project = projectsData.find((p) => p.slug === projectSlug);
    if (!project || project.screenshots.gallery.length === 0) return;
    const shots: GalleryScreenshot[] = project.screenshots.gallery.map((g) => ({
      src: g.src,
      title: `${project.name} — ${g.title}`,
      caption: g.caption,
      device: g.device,
    }));
    const idx = shots.findIndex((s) => s.src === src);
    setGalleryShots(shots);
    setGalleryIndex(idx >= 0 ? idx : 0);
  };

  const hoveredProject = hoveredSlug
    ? projectsData.find((p) => p.slug === hoveredSlug)
    : undefined;

  return (
    <>
      <ProjectTransitionOverlay state={transitionState} />

      <ScreenshotGallery
        screenshots={galleryShots}
        activeIndex={galleryIndex}
        onClose={() => setGalleryIndex(null)}
        onChangeIndex={setGalleryIndex}
      />

      {/* Fiddle-inspired MediaHover floating preview for Hairline Index mode */}
      <AnimatePresence>
        {viewMode === "index" &&
          !isTouch &&
          !reducedMotion &&
          hoveredProject?.screenshots.cover && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{
                opacity: 1,
                scale: 1,
                x: hoverPos.x + 22,
                y: hoverPos.y - 120,
              }}
              exit={{ opacity: 0, scale: 0.88 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="pointer-events-none fixed left-0 top-0 z-40 hidden h-44 w-72 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5 shadow-card lg:block"
            >
              <div className="relative h-full w-full overflow-hidden rounded-xl">
                <Image
                  src={hoveredProject.screenshots.cover}
                  alt={hoveredProject.name}
                  fill
                  sizes="288px"
                  className="object-cover object-top"
                />
              </div>
            </motion.div>
          )}
      </AnimatePresence>

      <section
        id="selected-works"
        ref={sectionRef}
        className="mx-auto max-w-[1200px] px-4 py-20 sm:px-8 sm:py-28"
      >
        {/* Editorial Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <ClipLabel>PORTFOLIO</ClipLabel>
              <span className="font-mono text-xs text-[var(--text-secondary)]">
                04 Featured Builds
              </span>
            </div>
            <h2 className="text-section font-editorial font-semibold text-[var(--text-primary)]">
              <span data-works-token className="inline-block will-change-transform">
                Selected
              </span>{" "}
              <span data-works-token className="inline-block will-change-transform">
                Works
              </span>
            </h2>
            <p className="mt-3 text-base text-[var(--text-secondary)] sm:text-lg">
              A collection of digital products I&apos;ve designed, developed and continue to
              explore.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            {/* Showcase vs Hairline Index Mode Toggle */}
            <div
              role="group"
              aria-label="Project showcase mode"
              className="inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode("showcase")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  viewMode === "showcase"
                    ? "bg-[var(--text-primary)] text-[var(--bg-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Showcase</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("index")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  viewMode === "index"
                    ? "bg-[var(--text-primary)] text-[var(--bg-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                <List className="h-3.5 w-3.5" />
                <span>Index</span>
              </button>
            </div>

            <MagneticButton
              href="/work"
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-orange)]"
            >
              <span>View All Projects</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>

        <HairlineReveal className="mb-12" />

        {viewMode === "showcase" ? (
          <div className="relative flex flex-col gap-10 md:gap-14">
            {projectsData.map((project, index) => (
              <div
                key={project.slug}
                id={`project-card-${project.slug}`}
                ref={(el) => {
                  cardsRef.current[index] = el;
                }}
                style={{ top: `${86 + index * 16}px` }}
                className="scroll-mt-24 md:sticky"
              >
                <ProjectCard
                  project={project}
                  priority={index === 0}
                  onNavigate={navigateToProject}
                  onInspectImage={(src) => openScreenshotPreview(project.slug, src)}
                />
              </div>
            ))}
          </div>
        ) : (
          /* Fiddle-inspired Hairline Project Index */
          <div className="divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
            {projectsData.map((project) => {
              const href = `/work/${project.slug}`;
              const handleOpen = (e: React.MouseEvent) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                navigateToProject(href, {
                  title: project.name,
                  bgColor: project.theme.bgPrimary,
                });
              };

              return (
                <div
                  key={project.slug}
                  onMouseEnter={() => setHoveredSlug(project.slug)}
                  onMouseMove={(e) => setHoverPos({ x: e.clientX, y: e.clientY })}
                  onMouseLeave={() => setHoveredSlug(null)}
                  className="group grid items-center gap-4 px-2 py-6 transition-colors duration-200 hover:bg-[var(--bg-secondary)]/80 md:grid-cols-12 md:px-4"
                >
                  <div className="flex items-baseline gap-4 md:col-span-4">
                    <span className="font-mono text-xs font-semibold text-[var(--accent-orange)]">
                      {project.number}
                    </span>
                    <div>
                      <Link
                        href={href}
                        onClick={handleOpen}
                        className="font-editorial text-2xl font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-orange)]"
                      >
                        {project.name}
                      </Link>
                      <p className="text-xs text-[var(--text-secondary)]">{project.tagline}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 md:col-span-3">
                    <DevelopmentStatus status={project.status} />
                  </div>

                  <div className="flex flex-wrap gap-1.5 md:col-span-2">
                    {project.techStack.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 md:col-span-3 md:justify-end">
                    <Link
                      href={href}
                      onClick={handleOpen}
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[#141819] hover:bg-[var(--accent-orange)] hover:text-[#141819]"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} GitHub`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--accent-orange)]"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} Live Demo`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bg-button)] text-[var(--bg-primary)] hover:bg-[var(--accent-orange)] hover:text-[#141819]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : project.isConcept ? (
                      <ComingSoonBadge className="px-2.5 py-1 text-[10px]" />
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
