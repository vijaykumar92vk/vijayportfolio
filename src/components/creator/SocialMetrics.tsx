"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Cpu,
  Palette,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import {
  AI_VIDEO_WORKFLOW_STAGES,
  CREATIVE_SKILL_GROUPS,
  CREATOR_METRICS,
  SkillLevel,
} from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import {
  APPLE_EASE,
  BentoSurface,
  CountUpValue,
  Reveal,
  StaggerBento,
  StaggerTile,
} from "@/components/ui/motion";
import { cn } from "@/lib/utils";

const LEVEL_BADGE: Record<SkillLevel, string> = {
  Proficient: "border-[#FF7A45]/40 bg-[#FF7A45]/12 text-[#FF9B6A]",
  "Working Knowledge": "border-amber-200/35 bg-amber-200/10 text-amber-200",
  Learning: "border-rose-300/35 bg-rose-300/10 text-rose-200",
  Exploring: "border-violet-400/35 bg-violet-400/12 text-violet-200",
};

/**
 * Interactive 5-Stage AI Video Making & Editing Pipeline +
 * Varied-Size Creator Analytics & Media Arsenal Bento.
 */
export function SocialMetrics() {
  const { playSfx } = useWorld();
  const reduced = useReducedMotion();
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [autoWalk, setAutoWalk] = useState(false);

  useEffect(() => {
    if (!autoWalk || reduced) return;
    const id = window.setInterval(() => {
      setActiveStageIdx((prev) => (prev + 1) % AI_VIDEO_WORKFLOW_STAGES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [autoWalk, reduced]);

  const activeStage = AI_VIDEO_WORKFLOW_STAGES[activeStageIdx];
  const heroMetric = CREATOR_METRICS[0];
  const companionMetrics = CREATOR_METRICS.slice(1);

  return (
    <section
      id="creator-workflow"
      className="relative border-b border-white/[0.07] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part A: Interactive AI Video Workflow Pipeline Bento */}
        <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-[#FF9B6A]">
              <Cpu className="h-3.5 w-3.5" />
              06 // AI VIDEO MAKING &amp; EDITING WORKFLOW
            </span>
            <h2 className="mt-2.5 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              End-to-end{" "}
              <span className="font-editorial font-normal italic text-[#FF9B6A]">
                AI video pipeline.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!reduced && (
              <button
                type="button"
                onClick={() => {
                  playSfx("click");
                  setAutoWalk((v) => !v);
                }}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] transition-colors",
                  autoWalk
                    ? "border-[#FF7A45] bg-[#FF7A45] font-semibold text-black"
                    : "border-white/12 bg-white/[0.04] text-zinc-200 hover:border-[#FF7A45]/50"
                )}
              >
                {autoWalk ? (
                  <>
                    <Pause className="h-3 w-3" />
                    Pause Walkthrough
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3 fill-current text-[#FF9B6A]" />
                    Auto Walkthrough
                  </>
                )}
              </button>
            )}
          </div>
        </Reveal>

        <BentoSurface
          theme="creator"
          hoverLift={false}
          spotlightColor="rgba(255, 122, 69, 0.12)"
          className="p-5 sm:p-8"
        >
          {/* Animated Pipeline Progress Track */}
          <div className="mb-5 h-1 w-full overflow-hidden rounded-full bg-white/[0.07]">
            <motion.div
              animate={{
                width: `${((activeStageIdx + 1) / AI_VIDEO_WORKFLOW_STAGES.length) * 100}%`,
              }}
              transition={{ duration: reduced ? 0 : 0.45, ease: APPLE_EASE }}
              className="h-full rounded-full bg-gradient-to-r from-[#FF7A45] via-[#FF3B7F] to-amber-200"
            />
          </div>

          {/* 5-Stage Bento Stepper */}
          <div
            role="tablist"
            aria-label="AI Video Workflow Stages"
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-5"
          >
            {AI_VIDEO_WORKFLOW_STAGES.map((stage, idx) => {
              const active = idx === activeStageIdx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    playSfx("click");
                    setAutoWalk(false);
                    setActiveStageIdx(idx);
                  }}
                  className={cn(
                    "relative overflow-hidden rounded-2xl border p-3.5 text-left transition-all duration-200",
                    active
                      ? "border-[#FF7A45]/55 bg-[#FF7A45]/12 text-white"
                      : "border-white/[0.07] bg-black/40 text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                  )}
                >
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className={active ? "text-[#FF9B6A]" : "text-zinc-500"}>
                      STEP {stage.step}
                    </span>
                    <ArrowRight
                      className={cn(
                        "h-3 w-3 transition-transform",
                        active ? "translate-x-0.5 text-[#FF9B6A]" : "opacity-35"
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

          {/* Active Stage Stage Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: APPLE_EASE }}
              className="mt-6 grid grid-cols-1 gap-5 rounded-[22px] border border-white/[0.08] bg-[#08060B] p-6 lg:grid-cols-12"
            >
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#FF9B6A]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>
                    STAGE {activeStage.step} {"//"} {activeStage.subtitle}
                  </span>
                </div>
                <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-white">
                  {activeStage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {activeStage.summary}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {activeStage.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-[#FF7A45]/20 bg-gradient-to-br from-[#1C1116] to-[#0B090F] p-5 lg:col-span-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                    Stage Deliverable
                  </p>
                  <p className="mt-2 font-mono text-lg font-bold text-white">
                    {activeStage.output}
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-2 border-t border-white/[0.07] pt-3 font-mono text-[10px] text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  Active R&amp;D Pipeline (2026)
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </BentoSurface>

        {/* Part B: Varied-Size Creator Analytics & Arsenal Bento */}
        <Reveal className="mb-10 mt-20 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div id="creator-metrics" className="scroll-mt-24">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-[#FF9B6A]">
              <BarChart3 className="h-3.5 w-3.5" />
              07 // ANALYTICS &amp; CREATIVE ARSENAL
            </span>
            <h2 className="mt-2.5 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Real reach &amp;{" "}
              <span className="font-editorial font-normal italic text-[#FF9B6A]">
                media toolkit.
              </span>
            </h2>
          </div>
          <p className="max-w-sm font-mono text-[11px] text-zinc-400">
            Baseline analytics recorded from YouTube, Instagram &amp; NIAT
            Mangalore Media dashboards.
          </p>
        </Reveal>

        {/* Asymmetric Metric Bento: Hero Reach Tile (5 cols) + 3 Metric Tiles (7 cols) */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {heroMetric && (
            <Reveal className="lg:col-span-5">
              <BentoSurface
                theme="creator"
                spotlightColor="rgba(255, 122, 69, 0.16)"
                className="flex h-full flex-col justify-between bg-gradient-to-br from-[#201218] via-[#110C13] to-[#08070B] p-6 sm:p-7"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF7A45]/35 bg-[#FF7A45]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#FF9B6A]">
                    FEATURED REACH SPIKE
                  </span>
                  <div className="mt-4 font-sans text-5xl font-bold tracking-tight text-white sm:text-6xl">
                    <CountUpValue
                      value={heroMetric.value}
                      decimals={1}
                      suffix={heroMetric.suffix}
                    />
                  </div>
                  <p className="mt-2 text-sm font-semibold text-zinc-200">
                    {heroMetric.label}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    {heroMetric.detail}
                  </p>
                </div>

                {/* Smooth Area Sparkline */}
                <svg viewBox="0 0 220 62" className="mt-6 h-16 w-full overflow-visible">
                  <defs>
                    <linearGradient id="creator-reach-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FF7A45" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#FF7A45" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {(() => {
                    const max = Math.max(...heroMetric.spark);
                    const pts = heroMetric.spark.map((v, i) => {
                      const x = (i / (heroMetric.spark.length - 1)) * 220;
                      const y = 54 - (v / max) * 46;
                      return `${x},${y}`;
                    });
                    const poly = pts.join(" ");
                    const area = `0,60 ${poly} 220,60`;
                    return (
                      <>
                        <polygon points={area} fill="url(#creator-reach-grad)" />
                        <polyline
                          fill="none"
                          stroke="#FF7A45"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          points={poly}
                        />
                        <circle
                          cx="220"
                          cy={54 - (heroMetric.spark[heroMetric.spark.length - 1] / max) * 46}
                          r="4"
                          fill="#FF3B7F"
                        />
                      </>
                    );
                  })()}
                </svg>
              </BentoSurface>
            </Reveal>
          )}

          <StaggerBento className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
            {companionMetrics.map((metric) => {
              const max = Math.max(...metric.spark);
              const points = metric.spark
                .map((v, idx) => {
                  const x = (idx / (metric.spark.length - 1)) * 120;
                  const y = 34 - (v / max) * 28;
                  return `${x},${y}`;
                })
                .join(" ");

              return (
                <StaggerTile key={metric.label}>
                  <BentoSurface
                    theme="creator"
                    spotlightColor="rgba(255, 59, 127, 0.13)"
                    className="flex h-full flex-col justify-between p-5"
                  >
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                        {metric.label}
                      </p>
                      <div className="mt-3 font-sans text-3xl font-bold tracking-tight text-white">
                        <CountUpValue
                          value={metric.value}
                          suffix={metric.suffix}
                        />
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                        {metric.detail}
                      </p>
                    </div>

                    <svg viewBox="0 0 120 38" className="mt-5 h-9 w-full">
                      <polyline
                        fill="none"
                        stroke="#FF9B6A"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={points}
                      />
                    </svg>
                  </BentoSurface>
                </StaggerTile>
              );
            })}
          </StaggerBento>
        </div>

        {/* Creative & Media Skills Matrix */}
        <StaggerBento className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-5">
          {CREATIVE_SKILL_GROUPS.map((group) => (
            <StaggerTile key={group.title}>
              <BentoSurface
                theme="creator"
                spotlightColor="rgba(255, 122, 69, 0.11)"
                className="flex h-full flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FF9B6A]">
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
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-4">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </BentoSurface>
            </StaggerTile>
          ))}
        </StaggerBento>
      </div>
    </section>
  );
}
