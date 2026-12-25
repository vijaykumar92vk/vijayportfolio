"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Clapperboard,
  Cpu,
  Image as ImageIcon,
  Megaphone,
  PenTool,
} from "lucide-react";
import {
  CREATOR_FOCUS_PILLARS,
  CreativeSkillNode,
  SkillLevel,
} from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import {
  APPLE_EASE,
  BentoArrowBadge,
  BentoSurface,
  Reveal,
} from "@/components/ui/motion";
import { cn } from "@/lib/utils";

interface CreativePillar {
  id: CreativeSkillNode["category"];
  index: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PILLARS: CreativePillar[] = [
  {
    id: "storytelling",
    index: "01",
    title: "Storytelling & Scripting",
    subtitle: "Narrative arcs, hooks & content communication",
    icon: PenTool,
  },
  {
    id: "editing",
    index: "02",
    title: "Video Editing & Color",
    subtitle: "Premiere Pro, CapCut, Resolve & After Effects",
    icon: Clapperboard,
  },
  {
    id: "thumbnails",
    index: "03",
    title: "Thumbnails & Design",
    subtitle: "Photoshop, Canva & CTR visual packaging",
    icon: ImageIcon,
  },
  {
    id: "strategy",
    index: "04",
    title: "Social Strategy",
    subtitle: "NIAT Media, AWS Builder Group & profile coaching",
    icon: Megaphone,
  },
  {
    id: "ai_workflow",
    index: "05",
    title: "AI Video Workflow",
    subtitle: "End-to-end AI video making & editing pipeline",
    icon: Cpu,
  },
];

const TIER_STYLE: Record<
  SkillLevel,
  { width: string; badge: string; bar: string }
> = {
  Proficient: {
    width: "92%",
    badge: "border-[#FF7A45]/40 bg-[#FF7A45]/12 text-[#FF9B6A]",
    bar: "from-[#FF9B6A] to-[#FF3B7F]",
  },
  "Working Knowledge": {
    width: "76%",
    badge: "border-amber-200/35 bg-amber-200/10 text-amber-200",
    bar: "from-amber-200 to-[#FF7A45]",
  },
  Learning: {
    width: "56%",
    badge: "border-rose-300/35 bg-rose-300/10 text-rose-200",
    bar: "from-rose-400 to-pink-300",
  },
  Exploring: {
    width: "46%",
    badge: "border-violet-300/35 bg-violet-400/12 text-violet-200",
    bar: "from-violet-400 to-[#FF3B7F]",
  },
};

const CREATIVE_TOOL_STRIP = [
  "Storytelling",
  "Scripting",
  "Thumbnails",
  "Communication",
  "Adobe Premiere Pro",
  "DaVinci Resolve",
  "After Effects",
  "Adobe Photoshop",
  "CapCut",
  "Canva",
  "Social Media Strategy",
  "AI Video Workflow",
  "Remotion",
  "NIAT Media Club",
];

/**
 * Tactile Studio Craft Bento Matrix (intentionally distinct from BUILD's
 * horizontal accordion: pairs a large spotlight studio stage with a 2x2
 * discipline selector bento matrix).
 */
export function CreateSkillsDeck() {
  const { playSfx } = useWorld();
  const reduced = useReducedMotion();
  const [activeId, setActiveId] =
    useState<CreativeSkillNode["category"]>("storytelling");

  const activePillar = PILLARS.find((p) => p.id === activeId) ?? PILLARS[0];
  const ActiveIcon = activePillar.icon;
  const activeSkills = CREATOR_FOCUS_PILLARS.filter(
    (s) => s.category === activePillar.id
  );
  const secondaryPillars = PILLARS.filter((p) => p.id !== activeId);

  const ticker = [...CREATIVE_TOOL_STRIP, ...CREATIVE_TOOL_STRIP];

  return (
    <section
      id="creator-skills"
      className="relative border-b border-white/[0.07] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#FF9B6A]">
              02 // CREATIVE CRAFT &amp; STRATEGY STACK
            </span>
            <h2 className="mt-2.5 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Creative{" "}
              <span className="font-editorial font-normal italic text-[#FF9B6A]">
                craft &amp; depth.
              </span>
            </h2>
          </div>

          {/* Sliding Pill Selector Bar */}
          <div
            role="tablist"
            aria-label="Creative craft disciplines"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-white/[0.09] bg-[#0D0A10] p-1.5 sm:rounded-full"
          >
            {PILLARS.map((pillar) => {
              const active = pillar.id === activeId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    playSfx("click");
                    setActiveId(pillar.id);
                  }}
                  className={cn(
                    "relative z-10 rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors",
                    active
                      ? "font-semibold text-black"
                      : "text-zinc-400 hover:text-white"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="creator-craft-tab"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#FF9B6A] to-[#FF7A45]"
                    />
                  )}
                  {pillar.index} · {pillar.title.split(" ")[0]}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Asymmetric Bento Craft Stage (7-Col Active Spotlight + 5-Col Interactive Bento Matrix) */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Featured Discipline Spotlight */}
          <BentoSurface
            theme="creator"
            hoverLift={false}
            spotlightColor="rgba(255, 122, 69, 0.14)"
            className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: APPLE_EASE }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-xs tracking-[0.22em] text-[#FF9B6A]">
                        DISCIPLINE {activePillar.index} / 0{PILLARS.length}
                      </span>
                      <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        {activePillar.title}
                      </h3>
                      <p className="mt-1 text-sm text-zinc-400">
                        {activePillar.subtitle}
                      </p>
                    </div>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#FF7A45]/35 bg-[#FF7A45]/12 text-[#FF9B6A]">
                      <ActiveIcon className="h-5 w-5" />
                    </span>
                  </div>

                  {/* Skill Detail Cards */}
                  <div className="mt-6 space-y-3.5">
                    {activeSkills.map((sk, idx) => {
                      const meta = TIER_STYLE[sk.proficiency];
                      return (
                        <motion.div
                          key={sk.id}
                          initial={
                            reduced ? { opacity: 0 } : { opacity: 0, y: 10 }
                          }
                          animate={
                            reduced ? { opacity: 1 } : { opacity: 1, y: 0 }
                          }
                          transition={{
                            duration: 0.32,
                            delay: reduced ? 0 : idx * 0.06,
                            ease: APPLE_EASE,
                          }}
                          className="rounded-2xl border border-white/[0.08] bg-black/45 p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-base font-semibold text-white">
                              {sk.name}
                            </span>
                            <span
                              className={cn(
                                "rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider",
                                meta.badge
                              )}
                            >
                              {sk.proficiency}
                            </span>
                          </div>

                          <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                            {sk.tagline}
                          </p>

                          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
                            <motion.div
                              initial={{ width: reduced ? meta.width : 0 }}
                              animate={{ width: meta.width }}
                              transition={{
                                duration: reduced ? 0 : 0.65,
                                delay: reduced ? 0 : 0.08 + idx * 0.05,
                                ease: APPLE_EASE,
                              }}
                              className={cn(
                                "h-full rounded-full bg-gradient-to-r",
                                meta.bar
                              )}
                            />
                          </div>

                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {sk.subSkills.map((sub) => (
                              <span
                                key={sub}
                                className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-zinc-200"
                              >
                                {sub}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </BentoSurface>

          {/* Right 2x2 Bento Discipline Selector Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {secondaryPillars.map((pillar) => {
              const Icon = pillar.icon;
              const skillsCount = CREATOR_FOCUS_PILLARS.filter(
                (s) => s.category === pillar.id
              ).length;

              return (
                <BentoSurface
                  key={pillar.id}
                  theme="creator"
                  interactive
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect discipline: ${pillar.title}`}
                  onClick={() => {
                    playSfx("click");
                    setActiveId(pillar.id);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      playSfx("click");
                      setActiveId(pillar.id);
                    }
                  }}
                  spotlightColor="rgba(255, 59, 127, 0.12)"
                  className="flex h-full flex-col justify-between p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#FF9B6A]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <BentoArrowBadge theme="creator" size="sm" />
                    </div>
                    <p className="mt-4 font-mono text-[10px] tracking-[0.2em] text-zinc-500">
                      {pillar.index}
                    </p>
                    <h4 className="mt-1 text-base font-bold tracking-tight text-white">
                      {pillar.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {pillar.subtitle}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-white/[0.06] pt-3 font-mono text-[10px] uppercase tracking-widest text-zinc-500 transition-colors group-hover:text-[#FF9B6A]">
                    {skillsCount} Focus Areas →
                  </div>
                </BentoSurface>
              );
            })}
          </div>
        </div>

        {/* Warm Studio Tool Strip */}
        <div className="relative mt-10 overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.015] py-3.5">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#070609] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#070609] to-transparent" />
          <div className="marquee-track flex w-max animate-marquee-left items-center gap-8 whitespace-nowrap px-4 pr-8">
            {ticker.map((tool, i) => (
              <span
                key={`${tool}-${i}`}
                className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-zinc-400 transition-colors hover:text-white"
              >
                <span className="h-1 w-1 rounded-full bg-[#FF7A45]" />
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
