"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import type { ProjectCaseStudy } from "@/types/portfolio";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { ViewProjectButton } from "@/components/projects/ViewProjectButton";
import {
  ComingSoonBadge,
  DevelopmentStatus,
} from "@/components/projects/DevelopmentStatus";
import { MagneticButton } from "@/components/ui/MagneticButton";

const LazyProjectInteractiveDemo = dynamic(
  () =>
    import("@/components/projects/ProjectInteractiveDemos").then(
      (m) => m.ProjectInteractiveDemo
    ),
  {
    ssr: false,
    loading: () => (
      <div className="mt-5 rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 p-4 font-mono text-xs text-[var(--text-secondary)]">
        Loading interactive simulation...
      </div>
    ),
  }
);

interface ProjectCardProps {
  project: ProjectCaseStudy;
  priority?: boolean;
  onNavigate: (href: string, opts: { title: string; bgColor: string }) => void;
  onInspectImage?: (src: string) => void;
}

export function ProjectCard({
  project,
  priority = false,
  onNavigate,
  onInspectImage,
}: ProjectCardProps) {
  const href = `/work/${project.slug}`;
  const cardRef = useRef<HTMLElement | null>(null);
  const [shouldLoadDemo, setShouldLoadDemo] = useState(false);

  // Lazy-mount interactive simulation once card enters or nears viewport
  useEffect(() => {
    const el = cardRef.current;
    if (!el || shouldLoadDemo) return;
    if (typeof IntersectionObserver === "undefined") {
      setShouldLoadDemo(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadDemo(true);
          io.disconnect();
        }
      },
      { rootMargin: "240px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shouldLoadDemo]);

  const handleOpen = (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(href, {
      title: project.name,
      bgColor: project.theme.bgPrimary,
    });
  };

  return (
    <article
      ref={cardRef}
      className="group/card relative overflow-hidden rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 shadow-[0_24px_60px_-20px_rgba(20,24,25,0.12)] transition-all duration-500 hover:border-[var(--accent-orange)]/70 hover:shadow-[0_32px_80px_-20px_rgba(20,24,25,0.18)] sm:rounded-[32px] sm:p-6"
    >
      {/* Dedicated Visual Showcase Area */}
      <Link
        href={href}
        onClick={handleOpen}
        data-cursor="project"
        data-cursor-label="View Project ↗"
        aria-label={`View ${project.name} case study`}
        className="block focus-visible:outline-none"
      >
        <ProjectCover
          project={project}
          priority={priority}
          onInspectImage={onInspectImage}
        />
      </Link>

      {/* Playable Interactive Simulation (Lazy-Loaded) */}
      {shouldLoadDemo && <LazyProjectInteractiveDemo slug={project.slug} />}

      {/* Minimal Editorial Info & Independent Action Buttons */}
      <div className="mt-5 flex flex-col justify-between gap-6 px-2 pb-2 pt-1 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <div className="mb-2.5 flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs font-semibold text-[var(--accent-orange)]">
              {project.number}
            </span>
            <span className="text-[var(--border-subtle)]">/</span>
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
              {project.category}
            </span>
            <DevelopmentStatus status={project.status} />
          </div>

          <Link href={href} onClick={handleOpen} className="inline-block">
            <h3 className="font-editorial text-2xl font-semibold text-[var(--text-primary)] transition-colors group-hover/card:text-[var(--accent-orange)] sm:text-3xl lg:text-4xl">
              {project.name}
              <span className="font-normal text-[var(--text-secondary)]">
                {" "}
                — {project.tagline}
              </span>
            </h3>
          </Link>

          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.shortDescription}
          </p>

          {/* Technology Stack */}
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            {project.isConcept && (
              <span className="mr-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#507A60]">
                Proposed:
              </span>
            )}
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Independent Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--border-subtle)] pt-4 lg:shrink-0 lg:justify-end lg:border-t-0 lg:pt-0">
          <Link href={href} onClick={handleOpen} tabIndex={-1}>
            <ViewProjectButton label="View Project" hoverLabel="Case Study" />
          </Link>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.name} GitHub repository`}
              className="group/gh inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-orange)] hover:bg-[var(--bg-card)]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/gh:-translate-y-0.5 group-hover/gh:translate-x-0.5" />
            </a>
          )}

          {project.liveDemoUrl ? (
            <MagneticButton
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              ariaLabel={`Open ${project.name} live website`}
              className="rounded-full bg-[var(--bg-button)] px-4 py-2.5 text-xs font-semibold text-[var(--bg-primary)] hover:bg-[var(--accent-orange)] hover:text-[#141819]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          ) : project.isConcept ? (
            <ComingSoonBadge label="Coming Soon" />
          ) : null}
        </div>
      </div>
    </article>
  );
}
