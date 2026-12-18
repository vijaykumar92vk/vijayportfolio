"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ArrowRight, BarChart3, Cpu, Palette, Sparkles } from "lucide-react";
import {
  AI_VIDEO_WORKFLOW_STAGES,
  CREATIVE_SKILL_GROUPS,
  CREATOR_METRICS,
  SkillLevel,
} from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import { SpotlightCard } from "@/components/ui/aceternity";
import { cn } from "@/lib/utils";

const LEVEL_BADGE: Record<SkillLevel, string> = {
  Proficient: "border-emerald-400/35 bg-emerald-400/10 text-emerald-300",
  "Working Knowledge": "border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#38BDF8]",
  Learning: "border-amber-300/35 bg-amber-300/10 text-amber-200",
  Exploring: "border-purple-400/35 bg-purple-400/10 text-purple-300",
};

function CountUpMetric({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const isFloat = !Number.isInteger(value);
    const start = performance.now();
    const duration = 1100;
    let raf = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const curr = value * eased;
      setDisplay(isFloat ? Number(curr.toFixed(1)) : Math.round(curr));
      if (t < 1) raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {Number.isInteger(value) ? display.toLocaleString() : display}
      {suffix}
    </span>
  );
}

/**
 * Interactive AI Video Making & Editing Workflow + Creator Analytics & Toolkit
 * styled to match LabSection + GitHubActivity in Build mode.
 */
export function SocialMetrics() {
  const { playSfx } = useWorld();
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const activeStage = AI_VIDEO_WORKFLOW_STAGES[activeStageIdx];

  return (
    <section
      id="creator-workflow"
      className="relative border-b border-white/[0.07] bg-[#060608] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part A: Interactive AI Video Workflow Lab (mirrors LabSection) */}
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">
              <Cpu className="h-3.5 w-3.5 text-[#38BDF8]" />
              06 // AI VIDEO MAKING &amp; EDITING WORKFLOW
            </span>
            <h2 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              End-to-end{" "}
              <span className="text-[#38BDF8]">AI video pipeline.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Currently building a complete AI video making &amp; editing
            workflow—connecting scripting, visual generation, automated rough
            cuts, Remotion captions, and thumbnail packaging.
          </p>
        </div>

        <SpotlightCard
          spotlightColor="rgba(56, 189, 248, 0.12)"
          className="p-6 sm:p-8"
        >
          {/* Pipeline Stage Stepper */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {AI_VIDEO_WORKFLOW_STAGES.map((stage, idx) => {
              const active = idx === activeStageIdx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => {
                    playSfx("click");
                    setActiveStageIdx(idx);
                  }}
                  className={cn(
                    "rounded-2xl border p-3.5 text-left transition-all",
                    active
                      ? "border-[#38BDF8]/50 bg-[#38BDF8]/10 text-white"
                      : "border-white/[0.07] bg-black/40 text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                  )}
                >
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className={active ? "text-[#38BDF8]" : "text-zinc-500"}>
                      STEP {stage.step}
                    </span>
                    <ArrowRight
                      className={cn(
                        "h-3 w-3 transition-transform",
                        active ? "translate-x-0.5 text-[#38BDF8]" : "opacity-40"
                      )}
                    />
                  </div>
                  <p className="mt-1.5 text-xs font-semibold leading-snug">
                    {stage.title}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Stage Details */}
          <div className="mt-6 grid grid-cols-1 gap-6 rounded-2xl border border-white/[0.07] bg-[#06070A] p-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#38BDF8]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  STAGE {activeStage.step} {"//"} {activeStage.subtitle}
                </span>
              </div>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">
                {activeStage.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {activeStage.summary}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {activeStage.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 lg:col-span-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  Workflow Output
                </p>
                <p className="mt-2 font-mono text-lg font-bold text-white">
                  {activeStage.output}
                </p>
              </div>
              <div className="mt-5 border-t border-white/[0.06] pt-3 font-mono text-[10px] text-emerald-300">
                ● Active R&amp;D Pipeline (2026)
              </div>
            </div>
          </div>
        </SpotlightCard>

        {/* Part B: Creator Analytics & Toolkit (mirrors GitHubActivity) */}
        <div
          id="creator-metrics"
          className="mt-20 mb-10 flex flex-col justify-between gap-3 md:flex-row md:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">
              <BarChart3 className="h-3.5 w-3.5 text-[#38BDF8]" />
              07 // ANALYTICS &amp; CREATIVE ARSENAL
            </span>
            <h2 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Real reach &amp;{" "}
              <span className="text-[#38BDF8]">media toolkit.</span>
            </h2>
          </div>
          <p className="max-w-sm font-mono text-[11px] text-zinc-400">
            Baseline analytics recorded from YouTube, Instagram &amp; NIAT
            Mangalore Media dashboards.
          </p>
        </div>

        {/* 4 Stat Cards matching GitHubActivity */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CREATOR_METRICS.map((metric) => {
            const max = Math.max(...metric.spark);
            const points = metric.spark
              .map((v, idx) => {
                const x = (idx / (metric.spark.length - 1)) * 120;
                const y = 34 - (v / max) * 28;
                return `${x},${y}`;
              })
              .join(" ");

            return (
              <SpotlightCard key={metric.label} className="p-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                    {metric.label}
                  </p>
                  <div className="mt-2 font-sans text-3xl font-bold tracking-tight text-white">
                    <CountUpMetric
                      value={metric.value}
                      suffix={metric.suffix}
                    />
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">{metric.detail}</p>
                </div>

                <svg viewBox="0 0 120 38" className="mt-4 h-9 w-full">
                  <polyline
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={points}
                  />
                </svg>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Creative & Media Skills Matrix */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {CREATIVE_SKILL_GROUPS.map((group) => (
            <SpotlightCard key={group.title} className="p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
                <Palette className="h-4 w-4" />
                {group.title}
              </div>

              <div className="mt-4 space-y-2">
                {group.tools.map((t) => (
                  <div
                    key={t.name}
                    className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-black/45 px-3 py-2"
                  >
                    <span className="text-xs font-semibold text-white">
                      {t.name}
                    </span>
                    <span
                      className={cn(
                        "rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider",
                        LEVEL_BADGE[t.level]
                      )}
                    >
                      {t.level}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
