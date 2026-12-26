"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  GitBranch,
  Github,
  Globe2,
  GraduationCap,
  Layers,
  MapPin,
} from "lucide-react";
import { profileConfig } from "@/data/profile";
import { formatIndiaTime } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import type { GitHubApiResponse } from "@/app/api/github/route";

export function BentoExpertiseSection() {
  const reducedMotion = usePrefersReducedMotion();
  const [indiaTime, setIndiaTime] = useState("--:-- IST");
  const [githubData, setGithubData] = useState<GitHubApiResponse | null>(null);

  useEffect(() => {
    const updateClock = () => setIndiaTime(`${formatIndiaTime()} IST`);
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const username = (profileConfig.githubUsername || "AMRUTACHARI").trim();
    let cancelled = false;

    fetch(`/api/github?username=${encodeURIComponent(username)}`)
      .then((res) => res.json())
      .then((data: GitHubApiResponse) => {
        if (!cancelled) setGithubData(data);
      })
      .catch(() => {
        if (!cancelled) {
          setGithubData({
            available: false,
            username,
            profileUrl: profileConfig.socials.github.href,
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
          Foundations, activity, and workflow.
        </h2>
      </div>

      {/* Focused Bento Grid (no duplicate skill lists) */}
      <div className="grid gap-4 md:grid-cols-12">
        {/* 1. GitHub Activity */}
        <motion.div
          {...cardMotion(0.04)}
          className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-orange)]/70 md:col-span-7"
        >
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-secondary)] text-[var(--text-primary)]">
                <Github className="h-4 w-4" />
              </span>
              <div>
                <h3 className="font-editorial text-xl font-semibold">GitHub Activity</h3>
                <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                  @{githubData?.username || profileConfig.githubUsername || "AMRUTACHARI"}
                </p>
              </div>
            </div>
            <a
              href={githubData?.profileUrl || profileConfig.socials.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-[11px] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-orange)]"
            >
              <span>View Profile</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          {!githubData ? (
            <p className="py-4 font-mono text-xs text-[var(--text-secondary)]">
              Loading GitHub activity...
            </p>
          ) : !githubData.available ? (
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
              <p className="text-sm font-medium text-[var(--text-primary)]">
                Public repositories and project source code are available directly on GitHub.
              </p>
              <a
                href={githubData.profileUrl || profileConfig.socials.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-button)] px-4 py-2 text-xs font-semibold text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-orange)] hover:text-[#141819]"
              >
                <span>Open @AMRUTACHARI on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          ) : (
            <div className="space-y-3">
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

              {githubData.repos && githubData.repos.length > 0 && (
                <div className="grid gap-2 sm:grid-cols-2">
                  {githubData.repos.map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 px-3 py-2 text-xs transition-colors hover:border-[var(--accent-orange)]"
                    >
                      <span className="truncate font-mono font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-orange)]">
                        {repo.name}
                      </span>
                      <span className="ml-2 shrink-0 font-mono text-[10px] text-[var(--text-secondary)]">
                        {repo.language || "Code"}
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </motion.div>

        {/* 2. Education & Location */}
        <motion.div
          {...cardMotion(0.08)}
          className="flex flex-col justify-between gap-4 rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-orange)]/70 md:col-span-5"
        >
          <div>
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
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-orange)]" />
              {profileConfig.location}
            </span>
            <span className="font-mono text-xs text-[var(--text-secondary)]">{indiaTime}</span>
          </div>
        </motion.div>

        {/* 3. Currently Learning */}
        <motion.div
          {...cardMotion(0.12)}
          className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-orange)]/70 md:col-span-5"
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

        {/* 4. Languages */}
        <motion.div
          {...cardMotion(0.16)}
          className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-orange)]/70 md:col-span-7"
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

        {/* 5. Development Workflow */}
        <motion.div
          {...cardMotion(0.2)}
          className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-orange)]/70 md:col-span-12"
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
