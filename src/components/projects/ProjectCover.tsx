"use client";

import React from "react";
import { Activity, Bot, CheckCircle2, Cpu, Dumbbell, Layers, Sparkles } from "lucide-react";
import type { ProjectCaseStudy } from "@/types/portfolio";
import {
  BrowserMockup,
  LaptopMockup,
  PhoneMockup,
} from "@/components/projects/DeviceMockups";

interface ProjectCoverProps {
  project: ProjectCaseStudy;
  priority?: boolean;
  onInspectImage?: (src: string) => void;
}

function GrossFitConceptScreen({ variant }: { variant: "dashboard" | "workout" | "bmi" }) {
  if (variant === "workout") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#1B1D1B] p-3.5 text-white">
        <div>
          <span className="font-mono text-[9px] uppercase tracking-wider text-[#D6F65A]">
            Flutter · workout.dart
          </span>
          <p className="mt-1 text-sm font-bold">Bulking · Beginner</p>
          <p className="text-[10px] text-white/60">Steady Volume Band</p>

          <div className="mt-3 space-y-2">
            {[
              { name: "Dumbbell Goblet Squat", meta: "3 × 10 · 60s rest" },
              { name: "Incline Push-Up", meta: "3 × 12 · 45s rest" },
              { name: "One-Arm DB Row", meta: "3 × 10 · 60s rest" },
            ].map((ex) => (
              <div
                key={ex.name}
                className="rounded-xl border border-white/10 bg-white/5 p-2.5"
              >
                <p className="text-[11px] font-semibold">{ex.name}</p>
                <p className="font-mono text-[9px] text-[#D6F65A]">{ex.meta}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-[#D6F65A] py-2 text-center text-[10px] font-bold text-[#141819]">
          Start Workout Session
        </div>
      </div>
    );
  }

  if (variant === "bmi") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#1B1D1B] p-3.5 text-white">
        <div>
          <span className="font-mono text-[9px] uppercase tracking-wider text-[#D6F65A]">
            Flutter · bmi.dart
          </span>
          <p className="mt-1 text-sm font-bold">BMI Tracker</p>

          <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-3 text-center">
            <Activity className="mx-auto h-4 w-4 text-[#D6F65A]" />
            <p className="mt-1 text-2xl font-extrabold">22.7</p>
            <p className="text-[10px] text-[#D6F65A]">Healthy weight range</p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-1/2 rounded-full bg-[#D6F65A]" />
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-1.5 text-[10px]">
            <div className="rounded-lg bg-white/5 p-2">
              <span className="opacity-60">Height</span>
              <p className="font-semibold">173 cm</p>
            </div>
            <div className="rounded-lg bg-white/5 p-2">
              <span className="opacity-60">Weight</span>
              <p className="font-semibold">68 kg</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-white/15 py-2 text-center text-[10px] font-semibold">
          Save Measurement
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#161816] p-4 text-white">
      <div>
        <div className="flex items-center justify-between">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-[#D6F65A] text-[#141819]">
            <Dumbbell className="h-4 w-4" />
          </span>
          <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[8px] text-[#D6F65A]">
            CONCEPT UI
          </span>
        </div>
        <p className="mt-3 text-base font-extrabold leading-tight">GROSSFIT AI</p>
        <p className="text-[10px] text-white/65">Train Smarter. Get Stronger.</p>

        <div className="mt-3 rounded-2xl border border-[#D6F65A]/30 bg-[#D6F65A]/10 p-3">
          <p className="font-mono text-[9px] uppercase text-[#D6F65A]">
            Random Forest Dose
          </p>
          <p className="mt-0.5 text-sm font-bold">Steady Progression</p>
          <p className="mt-1 text-[10px] text-white/75">
            30 min · Basic Equipment · 3×/wk
          </p>
        </div>

        <div className="mt-3 space-y-1.5">
          <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-[10px]">
            <span>Model Confidence</span>
            <span className="font-mono text-[#D6F65A]">120 trees</span>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-[10px]">
            <span>Persistence</span>
            <span className="font-mono text-white/75">Supabase RLS</span>
          </div>
        </div>
      </div>
      <div className="rounded-xl bg-[#D6F65A] py-2 text-center text-[10px] font-bold text-[#141819]">
        Open Today&apos;s Plan
      </div>
    </div>
  );
}

export function ProjectCover({ project, priority = false, onInspectImage }: ProjectCoverProps) {
  // PROJECT 01 — ATMOS AI: Floating Laptop + Mobile in #DDEBFA / #BFD9F5 / #EAF3FC atmosphere
  if (project.slug === "atmos-ai") {
    return (
      <div
        className="relative flex min-h-[340px] w-full items-center justify-center overflow-hidden rounded-[22px] px-4 py-8 sm:min-h-[450px] sm:px-8 sm:py-10"
        style={{
          background:
            "radial-gradient(circle at 20% 20%, #EAF3FC 0%, #DDEBFA 45%, #BFD9F5 100%)",
        }}
      >
        {/* Subtle cloud-inspired atmospheric lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/60 blur-3xl transition-transform duration-700 group-hover/card:translate-x-4"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 right-8 h-56 w-56 rounded-full bg-white/55 blur-3xl transition-transform duration-700 group-hover/card:-translate-x-4"
        />

        <div className="relative flex w-full max-w-[840px] items-end justify-center">
          <div className="w-[88%] transition-transform duration-500 ease-out group-hover/card:-translate-y-1.5 sm:w-[82%]">
            <LaptopMockup
              src={project.screenshots.desktop}
              alt="ATMOS AI Weather Intelligence Dashboard"
              priority={priority}
              onInspect={
                project.screenshots.desktop && onInspectImage
                  ? () => onInspectImage(project.screenshots.desktop!)
                  : undefined
              }
            />
          </div>

          {project.screenshots.mobile && (
            <div className="relative -ml-10 mb-1 w-[26%] min-w-[96px] max-w-[165px] transition-transform duration-500 ease-out group-hover/card:-translate-y-3 sm:-ml-12">
              <PhoneMockup
                src={project.screenshots.mobile}
                alt="ATMOS AI Mobile Weather Interface"
                priority={priority}
                onInspect={
                  onInspectImage ? () => onInspectImage(project.screenshots.mobile!) : undefined
                }
              />
            </div>
          )}
        </div>
      </div>
    );
  }

  // PROJECT 02 — FLORAai: Botanical Browser + Overlapping Mobile in #E5EDDF / #C8DBC1 / #F1F5EC
  if (project.slug === "flora-ai") {
    return (
      <div
        className="relative flex min-h-[340px] w-full items-center justify-center overflow-hidden rounded-[22px] px-4 py-8 sm:min-h-[450px] sm:px-8 sm:py-10"
        style={{
          background:
            "radial-gradient(circle at 80% 18%, #F1F5EC 0%, #E5EDDF 50%, #C8DBC1 100%)",
        }}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 220 220"
          className="pointer-events-none absolute -left-8 -top-8 h-52 w-52 text-[#2E6F40]/10 transition-transform duration-700 group-hover/card:rotate-6"
          fill="currentColor"
        >
          <path d="M40 190 C35 110, 95 45, 185 35 C175 120, 120 175, 40 190 Z" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 180 180"
          className="pointer-events-none absolute -bottom-8 -right-6 h-48 w-48 text-[#2E6F40]/10 transition-transform duration-700 group-hover/card:-rotate-6"
          fill="currentColor"
        >
          <path d="M25 145 C40 70, 100 35, 165 30 C145 100, 95 145, 25 145 Z" />
        </svg>

        <div className="relative flex w-full max-w-[840px] items-end justify-center">
          <div className="w-[88%] transition-transform duration-500 ease-out group-hover/card:-translate-y-1.5 sm:w-[82%]">
            <BrowserMockup
              src={project.screenshots.cover}
              alt="FLORAai Botanical Diagnostics Landing Page"
              urlLabel="amrutproject.vercel.app"
              priority={priority}
              onInspect={
                project.screenshots.cover && onInspectImage
                  ? () => onInspectImage(project.screenshots.cover!)
                  : undefined
              }
            />
          </div>

          {project.screenshots.mobile && (
            <div className="relative -ml-10 -mb-1 w-[26%] min-w-[96px] max-w-[165px] transition-transform duration-500 ease-out group-hover/card:-translate-y-3 sm:-ml-12">
              <PhoneMockup
                src={project.screenshots.mobile}
                alt="FLORAai Mobile Scanning Interface"
                priority={priority}
                onInspect={
                  onInspectImage ? () => onInspectImage(project.screenshots.mobile!) : undefined
                }
              />
            </div>
          )}
        </div>
      </div>
    );
  }

  // PROJECT 03 — GROSSFIT AI: Three athletic smartphone mockups (#202220 / #323632 / #D6F65A)
  if (project.slug === "grossfit-ai") {
    return (
      <div
        className="relative flex min-h-[360px] w-full flex-col items-center justify-center overflow-hidden rounded-[22px] px-4 py-8 sm:min-h-[460px] sm:px-8"
        style={{
          background:
            "radial-gradient(circle at 50% 25%, #323632 0%, #202220 75%, #171817 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 h-48 w-72 rounded-full bg-[#D6F65A]/15 blur-3xl"
        />

        <span className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-[#D6F65A]/35 bg-[#D6F65A]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#D6F65A]">
          Concept Mockup · Derived from Flutter Source (Awaiting APK Capture)
        </span>

        <div className="relative flex w-full max-w-[640px] items-center justify-center gap-2 sm:gap-5">
          <div className="hidden w-[29%] max-w-[175px] -rotate-6 transition-transform duration-500 group-hover/card:-translate-x-1.5 group-hover/card:-rotate-3 sm:block">
            <PhoneMockup
              alt="GROSSFIT AI Workout Plan Concept"
              fallback={<GrossFitConceptScreen variant="workout" />}
            />
          </div>

          <div className="z-10 w-[56%] max-w-[205px] transition-transform duration-500 group-hover/card:-translate-y-2 sm:w-[34%]">
            <PhoneMockup
              alt="GROSSFIT AI Dashboard Concept"
              fallback={<GrossFitConceptScreen variant="dashboard" />}
            />
          </div>

          <div className="hidden w-[29%] max-w-[175px] rotate-6 transition-transform duration-500 group-hover/card:translate-x-1.5 group-hover/card:rotate-3 sm:block">
            <PhoneMockup
              alt="GROSSFIT AI BMI Calculator Concept"
              fallback={<GrossFitConceptScreen variant="bmi" />}
            />
          </div>
        </div>
      </div>
    );
  }

  // PROJECT 04 — AgentOS: Scandinavian Minimalism & Japanese Simplicity (#FFFEFA / #F5F5F0 / #20221F / #507A60)
  return (
    <div
      className="relative flex min-h-[360px] w-full flex-col items-center justify-center overflow-hidden rounded-[22px] border border-[#E3E5DF] px-4 py-8 sm:min-h-[460px] sm:px-8"
      style={{
        background: "linear-gradient(155deg, #FFFEFA 0%, #F5F5F0 100%)",
      }}
    >
      {/* Nature-inspired subtle botanical & contour linework */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 260"
        className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 text-[#507A60]/10 transition-transform duration-700 group-hover/card:rotate-3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M40 220 C70 130, 140 60, 230 40" />
        <path d="M60 230 C95 145, 165 80, 240 65" />
        <path d="M85 240 C120 165, 185 105, 250 92" />
      </svg>

      {/* Prominent Design Concept label */}
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#507A60]/30 bg-[#507A60]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#507A60]">
          <Sparkles className="h-3 w-3" />
          Design Concept · Development Preview
        </span>
      </div>

      {/* Desktop Workspace Concept */}
      <div className="w-full max-w-[740px] transition-transform duration-500 group-hover/card:-translate-y-1.5">
        <BrowserMockup
          alt="AgentOS Design Concept Workspace"
          urlLabel="agentos.concept / workspace"
          className="border-[#E3E5DF] bg-[#FFFFFF]"
          fallback={
            <div className="grid h-full w-full grid-cols-12 bg-[#FFFEFA] text-[#20221F]">
              {/* Minimal Sidebar */}
              <div className="col-span-4 hidden flex-col justify-between border-r border-[#E3E5DF] bg-[#F5F5F0] p-4 sm:flex">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#507A60] text-white">
                      <Bot className="h-4 w-4" />
                    </span>
                    <span className="font-editorial text-base font-semibold">AgentOS</span>
                  </div>
                  <ul className="mt-5 space-y-1.5 text-[11px] font-medium text-[#6B7069]">
                    <li className="rounded-lg bg-white px-2.5 py-1.5 font-semibold text-[#20221F] shadow-sm">
                      Workspace
                    </li>
                    <li className="px-2.5 py-1">AI Agents</li>
                    <li className="px-2.5 py-1">Workflows</li>
                    <li className="px-2.5 py-1">Activity Monitor</li>
                  </ul>
                </div>
                <div className="rounded-xl border border-[#E3E5DF] bg-white p-2.5">
                  <p className="font-mono text-[9px] uppercase text-[#507A60]">Concept Mode</p>
                  <p className="mt-0.5 text-[10px] text-[#6B7069]">In Development</p>
                </div>
              </div>

              {/* Main Workspace Panel */}
              <div className="col-span-12 flex flex-col justify-between p-4 sm:col-span-8 sm:p-5">
                <div className="flex items-center justify-between border-b border-[#E3E5DF] pb-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#507A60]">
                      Workforce Orchestration
                    </p>
                    <p className="text-sm font-semibold">Active Agent Pipeline (Concept)</p>
                  </div>
                  <Layers className="h-4 w-4 text-[#507A60]" />
                </div>

                <div className="my-auto space-y-2 py-2">
                  {[
                    { role: "Planner Agent", desc: "Task Analysis & decomposition", state: "Design" },
                    { role: "Specialist Worker", desc: "API & tool execution step", state: "Concept" },
                    { role: "Validation Gate", desc: "Schema & human approval check", state: "Planned" },
                  ].map((item, idx) => (
                    <div
                      key={item.role}
                      className="flex items-center justify-between rounded-xl border border-[#E3E5DF] bg-white px-3.5 py-2.5 shadow-sm"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#F5F5F0] font-mono text-[10px] font-bold text-[#507A60]">
                          0{idx + 1}
                        </span>
                        <div>
                          <p className="text-xs font-semibold">{item.role}</p>
                          <p className="text-[10px] text-[#6B7069]">{item.desc}</p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#E3E5DF] bg-[#F5F5F0] px-2 py-0.5 font-mono text-[9px] text-[#20221F]">
                        {idx === 0 ? (
                          <CheckCircle2 className="h-2.5 w-2.5 text-[#507A60]" />
                        ) : (
                          <Cpu className="h-2.5 w-2.5 text-[#507A60]" />
                        )}
                        {item.state}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          }
        />
      </div>
    </div>
  );
}
