"use client";

import React, { useMemo, useState } from "react";
import { motion } from "motion/react";
import { projectsData } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ScreenshotGallery, type GalleryScreenshot } from "@/components/projects/ScreenshotGallery";
import {
  ProjectTransitionOverlay,
  useProjectNavigation,
} from "@/components/projects/ProjectTransition";
import { cn } from "@/lib/utils";

export function WorkArchiveClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const { navigateToProject, transitionState } = useProjectNavigation();
  const [galleryShots, setGalleryShots] = useState<GalleryScreenshot[]>([]);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projectsData.map((p) => p.category)))],
    []
  );

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return projectsData;
    return projectsData.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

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

  return (
    <>
      <ProjectTransitionOverlay state={transitionState} />

      <ScreenshotGallery
        screenshots={galleryShots}
        activeIndex={galleryIndex}
        onClose={() => setGalleryIndex(null)}
        onChangeIndex={setGalleryIndex}
      />

      <section className="mx-auto max-w-[1200px] px-4 pb-24 pt-28 sm:px-8 sm:pt-36">
        <div className="mb-12">
          <span className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-orange)]">
            <span className="h-px w-6 bg-[var(--accent-orange)]" />
            PORTFOLIO ARCHIVE
          </span>
          <h1 className="text-hero font-editorial font-semibold text-[var(--text-primary)]">
            Selected Works &amp; Case Studies
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[var(--text-secondary)] sm:text-lg">
            A collection of digital products I&apos;ve designed, developed and continue to
            explore—featuring authentic application screenshots, verified repositories, and
            transparent development milestones.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-sm",
                  selectedCategory === cat
                    ? "border-[#141819] bg-[var(--accent-orange)] text-[#141819] shadow-sm"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-orange)] hover:text-[var(--text-primary)]"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Immersive Editorial Project Cards */}
        <div className="grid gap-10">
          {filtered.map((project, idx) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <ProjectCard
                project={project}
                priority={idx === 0}
                onNavigate={navigateToProject}
                onInspectImage={(src) => openScreenshotPreview(project.slug, src)}
              />
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
