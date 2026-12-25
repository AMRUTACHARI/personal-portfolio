"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Github,
  Info,
} from "lucide-react";
import type { ProjectCaseStudy } from "@/types/portfolio";
import { ProjectCover } from "@/components/projects/ProjectCover";
import {
  BrowserMockup,
  FloatingScreenshot,
  PhoneMockup,
} from "@/components/projects/DeviceMockups";
import { ScreenshotGallery, type GalleryScreenshot } from "@/components/projects/ScreenshotGallery";
import { InteractiveArchitectureDiagram } from "@/components/projects/InteractiveArchitectureDiagram";
import { AgentWorkflowDiagram } from "@/components/projects/AgentWorkflowDiagram";
import { ProjectTimeline } from "@/components/projects/ProjectTimeline";
import {
  ComingSoonBadge,
  DevelopmentStatus,
} from "@/components/projects/DevelopmentStatus";
import { ViewProjectButton } from "@/components/projects/ViewProjectButton";
import {
  ProjectTransitionOverlay,
  useProjectNavigation,
} from "@/components/projects/ProjectTransition";
import { cn } from "@/lib/utils";

interface CaseStudyViewProps {
  project: ProjectCaseStudy;
  nextProject: ProjectCaseStudy;
}

export function CaseStudyView({ project, nextProject }: CaseStudyViewProps) {
  const [activeToc, setActiveToc] = useState("overview");
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const { navigateToProject, transitionState } = useProjectNavigation();

  const isAgentOS = project.slug === "agentos";

  const tocSections = useMemo(
    () =>
      isAgentOS
        ? [
            { id: "overview", label: "02. Overview & Scope" },
            { id: "showcase", label: "03. Design Concepts" },
            { id: "features", label: "04. Planned Features" },
            { id: "architecture", label: "05. Proposed Architecture" },
            { id: "roadmap", label: "06. Development Roadmap" },
            { id: "final-product", label: "07. Status & Future Scope" },
          ]
        : [
            { id: "overview", label: "02. Overview" },
            { id: "showcase", label: "03. Interface Showcase" },
            { id: "features", label: "04. Key Features" },
            { id: "architecture", label: "05. Architecture" },
            { id: "journey", label: "06. Development Journey" },
            { id: "final-product", label: "07. Final Product" },
          ],
    [isAgentOS]
  );

  const galleryShots: GalleryScreenshot[] = useMemo(
    () =>
      project.screenshots.gallery.map((g) => ({
        src: g.src,
        title: `${project.name} — ${g.title}`,
        caption: g.caption,
        device: g.device,
      })),
    [project]
  );

  const openGalleryBySrc = (src?: string) => {
    if (!src || galleryShots.length === 0) return;
    const idx = galleryShots.findIndex((s) => s.src === src);
    setGalleryIndex(idx >= 0 ? idx : 0);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveToc(entry.target.id);
          }
        }
      },
      { rootMargin: "-25% 0px -60% 0px" }
    );

    tocSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [tocSections]);

  const desktopShots = project.screenshots.gallery.filter((s) => s.device === "desktop");
  const mobileShot = project.screenshots.gallery.find((s) => s.device === "mobile");

  return (
    <>
      <ProjectTransitionOverlay state={transitionState} />

      <ScreenshotGallery
        screenshots={galleryShots}
        activeIndex={galleryIndex}
        onClose={() => setGalleryIndex(null)}
        onChangeIndex={setGalleryIndex}
      />

      <article className="mx-auto max-w-[1200px] px-4 pb-24 pt-28 sm:px-8 sm:pt-36">
        {/* SECTION 01 — PROJECT HERO */}
        <header className="mb-16">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-orange)] hover:text-[var(--text-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Work</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-orange)]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-button)] px-4 py-2 text-xs font-semibold text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-orange)] hover:text-[#141819]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : project.isConcept ? (
                <ComingSoonBadge label="Coming Soon" />
              ) : null}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-orange)]">
                Project {project.number} · {project.category}
              </span>
              <DevelopmentStatus status={project.status} />
            </div>

            <h1 className="text-hero font-editorial font-semibold text-[var(--text-primary)]">
              {project.name}
            </h1>
            <p className="mt-3 max-w-3xl text-lg text-[var(--text-secondary)] sm:text-2xl">
              {project.tagline}
            </p>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
              {project.shortDescription}
            </p>

            {/* Technology stack pills */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {project.isConcept && (
                <span className="mr-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#507A60]">
                  Proposed Stack:
                </span>
              )}
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Hero Authentic Device Stage */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="group/card mt-10 overflow-hidden rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 shadow-card sm:rounded-[32px] sm:p-6"
          >
            <ProjectCover
              project={project}
              priority
              onInspectImage={(src) => openGalleryBySrc(src)}
            />
          </motion.div>
        </header>

        {/* Body Layout with Floating TOC */}
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Sticky Table of Contents */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28 rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                Case Study Sections
              </p>
              <nav aria-label="Case study sections">
                <ul className="space-y-1">
                  {tocSections.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className={cn(
                          "block rounded-xl px-3 py-2 text-xs font-medium transition-colors",
                          activeToc === item.id
                            ? "bg-[var(--accent-soft)] font-semibold text-[var(--text-primary)]"
                            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        )}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-6 space-y-2 border-t border-[var(--border-subtle)] pt-4 text-xs">
                <div>
                  <span className="font-mono text-[10px] uppercase text-[var(--text-secondary)]">
                    Role
                  </span>
                  <p className="font-semibold text-[var(--text-primary)]">{project.role}</p>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase text-[var(--text-secondary)]">
                    Status
                  </span>
                  <p className="font-semibold text-[var(--text-primary)]">{project.status}</p>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Case Study Content */}
          <div className="space-y-20 lg:col-span-9">
            {/* SECTION 02 — PROJECT OVERVIEW */}
            <section id="overview" className="scroll-mt-28 space-y-8">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-orange)]">
                  Section 02
                </span>
                <h2 className="mt-1 font-editorial text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
                  Project Overview
                </h2>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                    About the Project
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {project.overview}
                  </p>
                </div>

                <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                    My Role &amp; Target Audience
                  </p>
                  <p className="mt-3 text-sm font-semibold text-[var(--text-primary)]">
                    {project.role}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm text-[var(--text-secondary)]">
                    {project.targetUsers.map((u) => (
                      <li key={u}>• {u}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-orange)]">
                    Problem Statement
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.problemStatement}
                  </p>
                </div>

                <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-green)]">
                    Proposed Solution
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.proposedSolution}
                  </p>
                </div>
              </div>

              {/* Proposed Stack Breakdown for AgentOS */}
              {project.proposedStackGroups && (
                <div className="rounded-[24px] border border-[#E3E5DF] bg-[#FFFEFA] p-6 text-[#20221F] dark:border-[var(--border-subtle)] dark:bg-[var(--bg-card)] dark:text-[var(--text-primary)]">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-editorial text-xl font-semibold">
                      Proposed Technology Stack
                    </h3>
                    <span className="rounded-full bg-[#507A60]/12 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#507A60]">
                      Planned Architecture (Not Yet Implemented)
                    </span>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {project.proposedStackGroups.map((grp) => (
                      <div
                        key={grp.layer}
                        className="rounded-2xl border border-[#E3E5DF] bg-[#F5F5F0] p-4 dark:border-[var(--border-subtle)] dark:bg-[var(--bg-secondary)]"
                      >
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#507A60]">
                          {grp.layer}
                        </p>
                        <p className="mt-1.5 text-sm font-medium">{grp.items.join(" · ")}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* SECTION 03 — INTERFACE SHOWCASE / DESIGN CONCEPTS */}
            <section id="showcase" className="scroll-mt-28 space-y-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-orange)]">
                    Section 03
                  </span>
                  <h2 className="mt-1 font-editorial text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
                    {isAgentOS ? "Interface Design Concepts" : "Interface Showcase"}
                  </h2>
                </div>
                {galleryShots.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setGalleryIndex(0)}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-xs font-semibold hover:border-[var(--accent-orange)]"
                  >
                    Open Fullscreen Gallery ({galleryShots.length})
                  </button>
                )}
              </div>

              {project.hasAuthenticScreenshots && desktopShots.length > 0 ? (
                <div className="space-y-8">
                  <div
                    className="rounded-[28px] p-5 sm:p-8"
                    style={{ backgroundColor: project.theme.bgPrimary }}
                  >
                    <BrowserMockup
                      src={desktopShots[0].src}
                      alt={desktopShots[0].title}
                      urlLabel={project.theme.urlLabel}
                      onInspect={() => openGalleryBySrc(desktopShots[0].src)}
                    />
                    <p className="mt-3 px-1 font-mono text-xs text-[#141819]/80">
                      {desktopShots[0].title} — {desktopShots[0].caption}
                    </p>
                  </div>

                  {desktopShots.length >= 3 && (
                    <div className="grid gap-6 md:grid-cols-2">
                      {desktopShots.slice(1, 3).map((shot) => (
                        <FloatingScreenshot
                          key={shot.src}
                          src={shot.src}
                          alt={shot.title}
                          caption={`${shot.title} — ${shot.caption}`}
                          onInspect={() => openGalleryBySrc(shot.src)}
                        />
                      ))}
                    </div>
                  )}

                  {mobileShot && desktopShots[3] && (
                    <div
                      className="grid items-center gap-8 rounded-[28px] border border-[var(--border-subtle)] p-6 sm:grid-cols-12 sm:p-8"
                      style={{ backgroundColor: project.theme.bgSecondary }}
                    >
                      <div className="sm:col-span-8">
                        <FloatingScreenshot
                          src={desktopShots[3].src}
                          alt={desktopShots[3].title}
                          caption={`${desktopShots[3].title} — ${desktopShots[3].caption}`}
                          onInspect={() => openGalleryBySrc(desktopShots[3].src)}
                        />
                      </div>
                      <div className="mx-auto w-48 sm:col-span-4 sm:w-full sm:max-w-[210px]">
                        <PhoneMockup
                          src={mobileShot.src}
                          alt={mobileShot.title}
                          onInspect={() => openGalleryBySrc(mobileShot.src)}
                        />
                        <p className="mt-2.5 text-center font-mono text-[11px] text-[#141819]/80">
                          {mobileShot.title}
                        </p>
                      </div>
                    </div>
                  )}

                  {desktopShots.length > 4 && (
                    <div className="grid gap-6 md:grid-cols-2">
                      {desktopShots.slice(4).map((shot) => (
                        <FloatingScreenshot
                          key={shot.src}
                          src={shot.src}
                          alt={shot.title}
                          caption={`${shot.title} — ${shot.caption}`}
                          onInspect={() => openGalleryBySrc(shot.src)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-[24px] border border-dashed border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8">
                  <div className="flex items-start gap-3">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-orange)]" />
                    <div>
                      <h3 className="font-editorial text-xl font-semibold text-[var(--text-primary)]">
                        {isAgentOS
                          ? "Design Concept · Authentic Development Captures Pending"
                          : "Authentic Screenshots Not Yet Captured"}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.slug === "grossfit-ai"
                          ? "GROSSFIT AI's Flutter source code and FastAPI ML backend are complete on GitHub, but Flutter/Android SDK are not installed on this machine to compile the APK and capture real device screens. Concept phone compositions above are faithfully modeled from mobile/lib/screens/."
                          : "AgentOS is currently in the Research & UI/UX Design stage. All interface previews shown on this page are explicitly labeled Design Concepts until Frontend & Backend milestones begin."}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* SECTION 04 — KEY FEATURES / PLANNED FEATURES */}
            <section id="features" className="scroll-mt-28 space-y-8">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-orange)]">
                  Section 04
                </span>
                <h2 className="mt-1 font-editorial text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
                  {isAgentOS ? "Planned Features & Capabilities" : "Key Features"}
                </h2>
              </div>

              <div className="space-y-6">
                {project.features.map((feat, idx) => {
                  const reversed = idx % 2 === 1;
                  return (
                    <motion.div
                      key={feat.number}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.45 }}
                      className="grid items-center gap-6 rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 lg:grid-cols-12"
                    >
                      <div
                        className={cn(
                          feat.screenshotSrc ? "lg:col-span-5" : "lg:col-span-12",
                          reversed && feat.screenshotSrc && "lg:order-2"
                        )}
                      >
                        <div className="mb-3 flex items-center gap-2.5">
                          <span className="font-mono text-xs font-bold text-[var(--accent-orange)]">
                            {feat.number}
                          </span>
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold",
                              feat.implemented
                                ? "bg-[var(--accent-green)]/15 text-[var(--accent-green)]"
                                : "bg-[var(--accent-soft)] text-[var(--accent-orange)]"
                            )}
                          >
                            {feat.implemented ? (
                              <>
                                <CheckCircle2 className="h-3 w-3" /> Implemented
                              </>
                            ) : (
                              <>
                                <Clock className="h-3 w-3" /> Planned
                              </>
                            )}
                          </span>
                        </div>

                        <h3 className="font-editorial text-2xl font-semibold text-[var(--text-primary)]">
                          {feat.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {feat.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {feat.tech.map((t) => (
                            <span
                              key={t}
                              className="rounded-full bg-[var(--bg-secondary)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {feat.screenshotSrc && (
                        <div className={cn("lg:col-span-7", reversed && "lg:order-1")}>
                          <FloatingScreenshot
                            src={feat.screenshotSrc}
                            alt={feat.screenshotAlt || feat.title}
                            onInspect={() => openGalleryBySrc(feat.screenshotSrc)}
                          />
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Complete 10-item Planned Feature Matrix for AgentOS */}
              {isAgentOS && (
                <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#507A60]">
                    Full Planned Feature Scope ({project.plannedFeatures.length})
                  </p>
                  <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {project.plannedFeatures.map((pf, i) => (
                      <div
                        key={pf}
                        className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm"
                      >
                        <span className="font-mono text-xs font-semibold text-[#507A60]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-medium text-[var(--text-primary)]">{pf}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* SECTION 05 — SYSTEM ARCHITECTURE & AGENT WORKFLOW */}
            <section id="architecture" className="scroll-mt-28 space-y-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-orange)]">
                  Section 05
                </span>
                <h2 className="mt-1 font-editorial text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
                  {project.architecture.isProposed
                    ? "Proposed System Architecture"
                    : "System Architecture"}
                </h2>
              </div>

              {isAgentOS && <AgentWorkflowDiagram />}

              <InteractiveArchitectureDiagram
                nodes={project.architecture.nodes}
                edges={project.architecture.edges}
                summary={project.architecture.summary}
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
                  <h3 className="font-editorial text-lg font-semibold">Frontend</h3>
                  <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                    {project.architecture.frontend.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
                  <h3 className="font-editorial text-lg font-semibold">Backend</h3>
                  <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                    {project.architecture.backend.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
                  <h3 className="font-editorial text-lg font-semibold">Database &amp; State</h3>
                  <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                    {project.architecture.database.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
                  <h3 className="font-editorial text-lg font-semibold">API Workflow</h3>
                  <ol className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                    {project.architecture.apiWorkflow.map((step, i) => (
                      <li key={step}>
                        <span className="font-mono text-xs font-semibold text-[var(--accent-orange)]">
                          0{i + 1}.{" "}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </section>

            {/* SECTION 06 — DEVELOPMENT JOURNEY / ROADMAP */}
            <section
              id={isAgentOS ? "roadmap" : "journey"}
              className="scroll-mt-28 space-y-6"
            >
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-orange)]">
                  Section 06
                </span>
                <h2 className="mt-1 font-editorial text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
                  {isAgentOS ? "Development Roadmap & Current Stage" : "Development Journey"}
                </h2>
              </div>

              {project.roadmap && <ProjectTimeline milestones={project.roadmap} />}

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { label: "Planning", text: project.journey.planning },
                  { label: "UI / UX Decisions", text: project.journey.uiDecisions },
                  { label: "Frontend Implementation", text: project.journey.frontendImpl },
                  { label: "Backend Integration", text: project.journey.backendIntegration },
                  { label: "Testing & Deployment", text: project.journey.testingAndDeployment },
                ].map((stage) => (
                  <div
                    key={stage.label}
                    className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6"
                  >
                    <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-orange)]">
                      {stage.label}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {stage.text}
                    </p>
                  </div>
                ))}

                <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-green)]">
                    Challenges &amp; Solutions
                  </p>
                  <ul className="mt-2.5 space-y-2 text-sm text-[var(--text-secondary)]">
                    {project.challenges.map((c) => (
                      <li key={c}>• Challenge: {c}</li>
                    ))}
                    {project.solutionsImplemented.map((s) => (
                      <li key={s}>• Solution: {s}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-primary)]">
                  Lessons Learned &amp; Future Scope
                </p>
                <div className="mt-3 grid gap-4 text-sm text-[var(--text-secondary)] sm:grid-cols-2">
                  <ul className="space-y-1.5">
                    {project.lessonsLearned.map((l) => (
                      <li key={l}>• {l}</li>
                    ))}
                  </ul>
                  <ul className="space-y-1.5">
                    {project.futureImprovements.map((f) => (
                      <li key={f}>→ {f}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* SECTION 07 — FINAL PRODUCT */}
            <section id="final-product" className="scroll-mt-28 space-y-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-orange)]">
                  Section 07
                </span>
                <h2 className="mt-1 font-editorial text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
                  {isAgentOS ? "Current Status & Next Steps" : "Final Product"}
                </h2>
              </div>

              <div className="rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8">
                {desktopShots.length >= 2 ? (
                  <div className="mb-8 grid gap-5 sm:grid-cols-2">
                    <FloatingScreenshot
                      src={desktopShots[0].src}
                      alt={desktopShots[0].title}
                      caption={desktopShots[0].title}
                      onInspect={() => openGalleryBySrc(desktopShots[0].src)}
                    />
                    <FloatingScreenshot
                      src={desktopShots[1].src}
                      alt={desktopShots[1].title}
                      caption={desktopShots[1].title}
                      onInspect={() => openGalleryBySrc(desktopShots[1].src)}
                    />
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    {project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-button)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-primary)] hover:bg-[var(--accent-orange)] hover:text-[#141819]"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>Open Live Website</span>
                      </a>
                    ) : project.isConcept ? (
                      <ComingSoonBadge label="Coming Soon — In Active Planning" />
                    ) : (
                      <DevelopmentStatus status={project.status} />
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-orange)]"
                      >
                        <Github className="h-4 w-4" />
                        <span>View Source Code</span>
                      </a>
                    )}
                  </div>

                  <Link
                    href={`/work/${nextProject.slug}`}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                      e.preventDefault();
                      navigateToProject(`/work/${nextProject.slug}`, {
                        title: nextProject.name,
                        bgColor: nextProject.theme.bgPrimary,
                      });
                    }}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-orange)] hover:underline"
                  >
                    <span>Explore Next Project</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* SECTION 08 — NEXT PROJECT */}
        <section className="mt-24 border-t border-[var(--border-subtle)] pt-14">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-orange)]">
            Section 08 · Next Project
          </span>
          <Link
            href={`/work/${nextProject.slug}`}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              navigateToProject(`/work/${nextProject.slug}`, {
                title: nextProject.name,
                bgColor: nextProject.theme.bgPrimary,
              });
            }}
            data-cursor="project"
            data-cursor-label="View Project ↗"
            className="group/card mt-4 block overflow-hidden rounded-[32px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-card transition-all duration-300 hover:border-[var(--accent-orange)] sm:p-8"
          >
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono text-xs font-semibold text-[var(--accent-orange)]">
                  {nextProject.number} · {nextProject.category}
                </span>
                <h2 className="mt-1 font-editorial text-3xl font-semibold text-[var(--text-primary)] transition-colors group-hover/card:text-[var(--accent-orange)] sm:text-5xl">
                  {nextProject.name}
                </h2>
                <p className="mt-1 text-base text-[var(--text-secondary)]">
                  {nextProject.tagline}
                </p>
              </div>
              <ViewProjectButton label="Explore Next" hoverLabel="Open Case Study" />
            </div>

            <ProjectCover project={nextProject} />
          </Link>
        </section>
      </article>
    </>
  );
}
