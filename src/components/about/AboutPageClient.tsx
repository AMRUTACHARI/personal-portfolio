"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Download,
  Github,
  GraduationCap,
  Heart,
  Linkedin,
  MapPin,
  Sparkles,
} from "lucide-react";
import { profileConfig } from "@/data/profile";
import { BrandLogoMark } from "@/components/ui/BrandLogoMark";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

export function AboutPageClient({ embedded = false }: { embedded?: boolean }) {
  const [activeProcessIdx, setActiveProcessIdx] = useState(0);
  const [resumeNotice, setResumeNotice] = useState(false);

  const activeProcess = profileConfig.process[activeProcessIdx];

  return (
    <div
      className={
        embedded
          ? "mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-24"
          : "mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-8 sm:pt-36"
      }
    >
      {/* Top Editorial Section Heading */}
      <div className="mb-10 sm:mb-12">
        <span className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-orange)]">
          <span className="h-px w-6 bg-[var(--accent-orange)]" />
          Biography
        </span>
        {embedded ? (
          <h2 className="text-section font-editorial font-semibold text-[var(--text-primary)]">
            About Me
          </h2>
        ) : (
          <h1 className="text-hero font-editorial font-semibold text-[var(--text-primary)]">
            About Me
          </h1>
        )}
      </div>

      {/* Top Editorial Bio + Portrait */}
      <section className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-sm">
            {/* Handwritten annotation */}
            <p className="text-hand mb-2 -rotate-3 text-[var(--accent-orange)]">
              Hey, I&apos;m Amrut!
            </p>

            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-card">
              {profileConfig.portraitImage ? (
                <Image
                  src={profileConfig.portraitImage}
                  alt={`${profileConfig.name} portrait`}
                  fill
                  sizes="(max-width: 1024px) 90vw, 384px"
                  className="object-cover object-top"
                  priority
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-between bg-[var(--bg-secondary)] p-8 text-center">
                  <div className="flex w-full items-center justify-between font-mono text-xs text-[var(--text-secondary)]">
                    <span>BCA · INDIA</span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[var(--accent-green)]" />
                      Available
                    </span>
                  </div>

                  {/* Clean editorial SVG silhouette monogram */}
                  <div className="flex flex-col items-center">
                    <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#141819] bg-[var(--accent-orange)] text-[#141819] shadow-sticker">
                      <BrandLogoMark className="h-16 w-16" strokeWidth={4} animate />
                    </div>
                    <p className="mt-5 font-editorial text-2xl font-semibold text-[var(--text-primary)]">
                      {profileConfig.name}
                    </p>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {profileConfig.title}
                    </p>
                  </div>

                  <p className="rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 font-mono text-[11px] text-[var(--text-secondary)]">
                    Add photo in <code className="text-[var(--accent-orange)]">public/images/</code>{" "}
                    &amp; set <code className="text-[var(--accent-orange)]">portraitImage</code> in{" "}
                    <code className="text-[var(--accent-orange)]">profile.ts</code>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <h3 className="font-editorial text-2xl font-semibold leading-tight text-[var(--text-primary)] sm:text-3xl">
            Designing &amp; engineering thoughtful software.
          </h3>
          <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {profileConfig.aboutIntro}
          </p>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {profileConfig.aboutStory.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          {/* Quick facts */}
          <div className="mt-7 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-xs font-medium">
              <GraduationCap className="h-4 w-4 text-[var(--accent-orange)]" />
              {profileConfig.education}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-xs font-medium">
              <MapPin className="h-4 w-4 text-[var(--accent-orange)]" />
              {profileConfig.location}
            </span>
          </div>

          {/* Action buttons: Download Resume + Socials */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {profileConfig.resumePath ? (
              <MagneticButton
                href={profileConfig.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[var(--bg-button)] px-6 py-3 text-sm font-semibold text-[var(--bg-primary)] hover:bg-[var(--accent-orange)] hover:text-[#141819]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </MagneticButton>
            ) : (
              <MagneticButton
                onClick={() => setResumeNotice((v) => !v)}
                className="rounded-full bg-[var(--bg-button)] px-6 py-3 text-sm font-semibold text-[var(--bg-primary)] hover:bg-[var(--accent-orange)] hover:text-[#141819]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </MagneticButton>
            )}

            {profileConfig.socials.github.configured && (
              <a
                href={profileConfig.socials.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold hover:border-[var(--accent-orange)]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            )}
            {profileConfig.socials.linkedin.configured && (
              <a
                href={profileConfig.socials.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold hover:border-[var(--accent-orange)]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            )}
          </div>

          {resumeNotice && !profileConfig.resumePath && (
            <div className="mt-4 rounded-2xl border border-dashed border-[var(--accent-orange)] bg-[var(--accent-soft)] p-4 text-xs leading-relaxed text-[var(--text-primary)]">
              Resume PDF is not uploaded yet. Place your PDF in{" "}
              <code className="font-mono font-semibold">public/resume/amrut-achari-resume.pdf</code>{" "}
              and update <code className="font-mono font-semibold">resumePath</code> in{" "}
              <code className="font-mono font-semibold">src/data/profile.ts</code>.
            </div>
          )}
        </div>
      </section>

      {/* Interests & Career Goals */}
      <section className="mt-20 grid gap-5 md:grid-cols-12">
        <div className="rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 md:col-span-6">
          <div className="mb-4 flex items-center gap-2 text-[var(--accent-orange)]">
            <Sparkles className="h-5 w-5" />
            <h2 className="font-editorial text-2xl font-semibold text-[var(--text-primary)]">
              Technical Interests
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {profileConfig.interests.map((interest) => (
              <span
                key={interest}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-sm font-medium text-[var(--text-primary)]"
              >
                {interest}
              </span>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-[var(--text-secondary)]">
            <strong className="text-[var(--text-primary)]">Career Goal: </strong>
            {profileConfig.careerGoals}
          </p>
        </div>

        <div className="rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 md:col-span-6">
          <div className="mb-4 flex items-center gap-2 text-[var(--accent-orange)]">
            <Heart className="h-5 w-5" />
            <h2 className="font-editorial text-2xl font-semibold text-[var(--text-primary)]">
              Personal Interests
            </h2>
          </div>
          <ul className="space-y-3 text-sm text-[var(--text-secondary)] sm:text-base">
            {profileConfig.personalInterests.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-orange)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Animated Vertical Timeline (Education & Development Journey) */}
      <section className="mt-24">
        <div className="mb-10">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-orange)]">
            Journey
          </span>
          <h2 className="mt-2 text-section font-editorial font-semibold text-[var(--text-primary)]">
            Education &amp; Development Path
          </h2>
        </div>

        <div className="relative space-y-6 border-l-2 border-[var(--border-subtle)] pl-6 sm:pl-10">
          {profileConfig.timeline.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="relative rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[33px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--bg-primary)] bg-[var(--accent-orange)] sm:-left-[49px]"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-orange)]">
                  {item.category} · {item.period}
                </span>
                <span className="font-mono text-xs text-[var(--text-secondary)]">
                  {item.subtitle}
                </span>
              </div>
              <h3 className="mt-2 font-editorial text-2xl font-semibold text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Interactive 6-Step Development Process */}
      <section className="mt-24">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-orange)]">
              Interactive Process
            </span>
            <h2 className="mt-2 text-section font-editorial font-semibold text-[var(--text-primary)]">
              Discover → Deploy
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-orange)] hover:underline"
          >
            <span>Collaborate with me</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {profileConfig.process.map((step, idx) => {
            const active = idx === activeProcessIdx;
            return (
              <button
                key={step.step}
                type="button"
                onClick={() => setActiveProcessIdx(idx)}
                className={cn(
                  "rounded-2xl border p-4 text-left transition-all",
                  active
                    ? "border-[#141819] bg-[var(--accent-orange)] text-[#141819] shadow-sticker"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--accent-orange)]"
                )}
              >
                <span className="font-mono text-xs font-bold opacity-75">{step.step}</span>
                <p className="mt-1 font-editorial text-xl font-semibold">{step.title}</p>
              </button>
            );
          })}
        </div>

        <motion.div
          key={activeProcess.step}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-5 flex flex-col justify-between gap-4 rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-orange)]">
              Phase {activeProcess.step} — {activeProcess.title}
            </span>
            <p className="mt-2 text-base leading-relaxed text-[var(--text-secondary)]">
              {activeProcess.description}
            </p>
          </div>
          <div className="shrink-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
              Key Output
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
              {activeProcess.deliverable}
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
