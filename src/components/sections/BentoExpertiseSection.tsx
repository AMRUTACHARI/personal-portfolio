"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  BookOpen,
  Code2,
  Cpu,
  GitBranch,
  Github,
  Globe2,
  GraduationCap,
  Layers,
  MapPin,
  Server,
  Wrench,
} from "lucide-react";
import { profileConfig } from "@/data/profile";
import { bentoTechGroups } from "@/data/skills";
import { formatIndiaTime } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

interface GitHubSummary {
  configured: boolean;
  username?: string;
  publicRepos?: number;
  followers?: number;
  recentEvents?: number;
  profileUrl?: string;
  error?: string;
}

export function BentoExpertiseSection() {
  const reducedMotion = usePrefersReducedMotion();
  const [indiaTime, setIndiaTime] = useState("--:-- IST");
  const [githubData, setGithubData] = useState<GitHubSummary | null>(null);

  useEffect(() => {
    const updateClock = () => setIndiaTime(`${formatIndiaTime()} IST`);
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const username = profileConfig.githubUsername.trim();
    if (!username) {
      setGithubData({ configured: false });
      return;
    }

    let cancelled = false;
    fetch(`/api/github?username=${encodeURIComponent(username)}`)
      .then((res) => res.json())
      .then((data: GitHubSummary) => {
        if (!cancelled) setGithubData(data);
      })
      .catch(() => {
        if (!cancelled) {
          setGithubData({
            configured: true,
            username,
            error: "Unable to load GitHub API right now.",
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const cardMotion = (delay = 0) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-8 sm:py-28">
      {/* Header */}
      <div className="mb-12">
        <span className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-orange)]">
          <span className="h-px w-6 bg-[var(--accent-orange)]" />
          Expertise &amp; Background
        </span>
        <h2 className="text-section font-editorial font-semibold text-[var(--text-primary)]">
          Tools, foundations, and workflow.
        </h2>
      </div>

      {/* Asymmetric Bento Grid (10 distinct cards) */}
      <div className="grid gap-4 md:grid-cols-12">
        {/* 1. Frontend Technologies */}
        <motion.div
          {...cardMotion(0.02)}
          className="group rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-orange)]/70 md:col-span-6"
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-orange)]">
                <Code2 className="h-4 w-4" />
              </span>
              <h3 className="font-editorial text-xl font-semibold">Frontend Technologies</h3>
            </div>
            <span className="font-mono text-xs text-[var(--text-secondary)]">UI &amp; Motion</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {bentoTechGroups.frontend.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs text-[var(--text-primary)] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-orange)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

        {/* 2. Backend Technologies */}
        <motion.div
          {...cardMotion(0.06)}
          className="group rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-orange)]/70 md:col-span-6"
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-secondary)] text-[var(--text-primary)]">
                <Server className="h-4 w-4" />
              </span>
              <h3 className="font-editorial text-xl font-semibold">Backend Technologies</h3>
            </div>
            <span className="font-mono text-xs text-[var(--text-secondary)]">APIs &amp; Data</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {bentoTechGroups.backend.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs text-[var(--text-primary)] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-orange)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

        {/* 3. AI & Machine Learning */}
        <motion.div
          {...cardMotion(0.1)}
          className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-orange)]/70 md:col-span-4"
        >
          <div className="mb-4 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-orange)]">
              <Cpu className="h-4 w-4" />
            </span>
            <h3 className="font-editorial text-xl font-semibold">AI &amp; Machine Learning</h3>
          </div>
          <p className="mb-4 text-sm text-[var(--text-secondary)]">
            Building intuitive user interfaces around applied ML models and agent pipelines.
          </p>
          <div className="flex flex-wrap gap-1.5">
            {bentoTechGroups.aiMl.map((item) => (
              <span
                key={item}
                className="rounded-full bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        {/* 4. Development Tools */}
        <motion.div
          {...cardMotion(0.14)}
          className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-orange)]/70 md:col-span-4"
        >
          <div className="mb-4 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-secondary)] text-[var(--text-primary)]">
              <Wrench className="h-4 w-4" />
            </span>
            <h3 className="font-editorial text-xl font-semibold">Development Tools</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {bentoTechGroups.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs text-[var(--text-primary)]"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>

        {/* 5. Education */}
        <motion.div
          {...cardMotion(0.18)}
          className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-orange)]/70 md:col-span-4"
        >
          <div className="mb-3 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-orange)]">
              <GraduationCap className="h-4 w-4" />
            </span>
            <h3 className="font-editorial text-xl font-semibold">Education</h3>
          </div>
          <p className="font-semibold text-[var(--text-primary)]">{profileConfig.education}</p>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            Studying computer science fundamentals, databases, algorithms, and software design in{" "}
            {profileConfig.location}.
          </p>
        </motion.div>

        {/* 6. Currently Learning */}
        <motion.div
          {...cardMotion(0.22)}
          className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-orange)]/70 md:col-span-4"
        >
          <div className="mb-3 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-secondary)] text-[var(--text-primary)]">
              <BookOpen className="h-4 w-4" />
            </span>
            <h3 className="font-editorial text-xl font-semibold">Currently Learning</h3>
          </div>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
            {profileConfig.currentlyLearning.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-orange)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* 7. GitHub Contribution Activity (Real API or explicit config prompt) */}
        <motion.div
          {...cardMotion(0.26)}
          className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-orange)]/70 md:col-span-5"
        >
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-secondary)] text-[var(--text-primary)]">
                <Github className="h-4 w-4" />
              </span>
              <h3 className="font-editorial text-xl font-semibold">GitHub Activity</h3>
            </div>
            <span className="font-mono text-[11px] text-[var(--text-secondary)]">Live API</span>
          </div>

          {!githubData || !githubData.configured ? (
            <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
              <p className="text-sm font-medium text-[var(--text-primary)]">
                GitHub username not configured yet
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                Set <code className="font-mono text-[var(--accent-orange)]">NEXT_PUBLIC_GITHUB_USERNAME</code> in{" "}
                <code className="font-mono">.env.local</code> or <code className="font-mono">src/data/profile.ts</code> to fetch real public repositories and recent activity via the GitHub API.
              </p>
            </div>
          ) : githubData.error ? (
            <p className="text-sm text-[var(--text-secondary)]">{githubData.error}</p>
          ) : (
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-xl bg-[var(--bg-secondary)] p-3">
                <p className="font-mono text-[11px] text-[var(--text-secondary)]">Public Repos</p>
                <p className="mt-1 font-editorial text-2xl font-semibold">
                  {githubData.publicRepos ?? 0}
                </p>
              </div>
              <div className="rounded-xl bg-[var(--bg-secondary)] p-3">
                <p className="font-mono text-[11px] text-[var(--text-secondary)]">Recent Events</p>
                <p className="mt-1 font-editorial text-2xl font-semibold">
                  {githubData.recentEvents ?? 0}
                </p>
              </div>
              <div className="rounded-xl bg-[var(--bg-secondary)] p-3">
                <p className="font-mono text-[11px] text-[var(--text-secondary)]">Followers</p>
                <p className="mt-1 font-editorial text-2xl font-semibold">
                  {githubData.followers ?? 0}
                </p>
              </div>
            </div>
          )}
        </motion.div>

        {/* 8. Location */}
        <motion.div
          {...cardMotion(0.3)}
          className="flex flex-col justify-between rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-orange)]/70 md:col-span-3"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-orange)]">
              <MapPin className="h-4 w-4" />
            </span>
            <h3 className="font-editorial text-xl font-semibold">Location</h3>
          </div>
          <div className="mt-4">
            <p className="text-lg font-semibold text-[var(--text-primary)]">
              {profileConfig.location}
            </p>
            <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
              Local time: {indiaTime}
            </p>
          </div>
        </motion.div>

        {/* 9. Languages */}
        <motion.div
          {...cardMotion(0.34)}
          className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-orange)]/70 md:col-span-5"
        >
          <div className="mb-3 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-secondary)] text-[var(--text-primary)]">
              <Globe2 className="h-4 w-4" />
            </span>
            <h3 className="font-editorial text-xl font-semibold">Languages</h3>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {profileConfig.spokenLanguages.map((lang) => (
              <div
                key={lang.name}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3"
              >
                <p className="text-sm font-semibold text-[var(--text-primary)]">{lang.name}</p>
                <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                  {lang.proficiency}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 10. Development Workflow */}
        <motion.div
          {...cardMotion(0.38)}
          className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-orange)]/70 md:col-span-7"
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-orange)]">
                <GitBranch className="h-4 w-4" />
              </span>
              <h3 className="font-editorial text-xl font-semibold">Development Workflow</h3>
            </div>
            <Layers className="h-4 w-4 text-[var(--text-secondary)]" />
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {profileConfig.process.map((step) => (
              <div
                key={step.step}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3 transition-colors hover:border-[var(--accent-orange)]"
              >
                <span className="font-mono text-[10px] font-semibold text-[var(--accent-orange)]">
                  {step.step}
                </span>
                <p className="mt-0.5 text-xs font-semibold text-[var(--text-primary)]">
                  {step.title}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
