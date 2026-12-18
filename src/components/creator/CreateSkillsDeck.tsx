"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
    badge: "border-emerald-400/35 bg-emerald-400/10 text-emerald-300",
    bar: "from-emerald-400 to-teal-300",
  },
  "Working Knowledge": {
    width: "74%",
    badge: "border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#38BDF8]",
    bar: "from-[#38BDF8] to-indigo-400",
  },
  Learning: {
    width: "54%",
    badge: "border-amber-300/35 bg-amber-300/10 text-amber-200",
    bar: "from-amber-300 to-orange-300",
  },
  Exploring: {
    width: "44%",
    badge: "border-purple-400/35 bg-purple-400/10 text-purple-300",
    bar: "from-purple-400 to-fuchsia-300",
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
 * Horizontal Expanding Capability Deck matching SkillsOrbit in Build mode.
 */
export function CreateSkillsDeck() {
  const { playSfx } = useWorld();
  const [activeId, setActiveId] =
    useState<CreativeSkillNode["category"]>("storytelling");

  const ticker = [...CREATIVE_TOOL_STRIP, ...CREATIVE_TOOL_STRIP];

  return (
    <section
      id="creator-skills"
      className="relative border-b border-white/[0.07] bg-[#060608] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">
              02 // CREATIVE CRAFT &amp; STRATEGY STACK
            </span>
            <h2 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Creative{" "}
              <span className="text-[#38BDF8]">skills &amp; depth.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Hover or click any pillar to explore my storytelling, thumbnail,
            scripting, social strategy, and AI video workflow stack.
          </p>
        </div>

        {/* Horizontal Expanding Accordion Cards */}
        <div className="flex flex-col gap-3 lg:h-[430px] lg:flex-row">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            const isActive = activeId === pillar.id;
            const pillarSkills = CREATOR_FOCUS_PILLARS.filter(
              (s) => s.category === pillar.id
            );

            return (
              <motion.div
                key={pillar.id}
                layout
                onMouseEnter={() => {
                  if (activeId !== pillar.id) {
                    setActiveId(pillar.id);
                    playSfx("hover");
                  }
                }}
                onClick={() => {
                  setActiveId(pillar.id);
                  playSfx("click");
                }}
                animate={{
                  flexGrow: isActive ? 3.2 : 1,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 30 }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(pillar.id);
                  }
                }}
                className={cn(
                  "group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-colors duration-300 lg:basis-0",
                  isActive
                    ? "border-white/20 bg-gradient-to-b from-[#111319] to-[#0A0B0F] shadow-[0_20px_70px_rgba(0,0,0,0.65)]"
                    : "border-white/[0.07] bg-[#090A0D] hover:border-white/15"
                )}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent"
                  />
                )}

                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span
                      className={cn(
                        "font-mono text-[11px] tracking-[0.22em]",
                        isActive ? "text-[#38BDF8]" : "text-zinc-600"
                      )}
                    >
                      {pillar.index}
                    </span>
                    <h3 className="mt-2 text-xl font-bold tracking-tight text-white sm:text-2xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      {pillar.subtitle}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border transition-colors",
                      isActive
                        ? "border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8]"
                        : "border-white/10 bg-white/[0.03] text-zinc-500"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  {isActive ? (
                    <motion.div
                      key={`content-${pillar.id}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.28 }}
                      className="mt-6 space-y-4 overflow-y-auto pr-1"
                    >
                      {pillarSkills.map((sk) => {
                        const meta = TIER_STYLE[sk.proficiency];
                        return (
                          <div
                            key={sk.id}
                            className="rounded-2xl border border-white/[0.07] bg-black/45 p-3.5"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-sm font-semibold text-white">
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

                            <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: meta.width }}
                                transition={{
                                  duration: 0.55,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                className={cn(
                                  "h-full rounded-full bg-gradient-to-r",
                                  meta.bar
                                )}
                              />
                            </div>

                            <p className="mt-2 text-[11px] leading-relaxed text-zinc-400">
                              {sk.tagline}
                            </p>

                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {sk.subSkills.map((sub) => (
                                <span
                                  key={sub}
                                  className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                                >
                                  {sub}
                                </span>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`collapsed-${pillar.id}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4 font-mono text-[10px] uppercase tracking-widest text-zinc-500"
                    >
                      <span>{pillarSkills.length} Focus Areas</span>
                      <span className="text-zinc-400 group-hover:text-white">
                        Expand →
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Clean Monochrome Tool & Craft Marquee matching SkillsOrbit */}
        <div className="relative mt-10 overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.015] py-3.5">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#060608] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#060608] to-transparent" />
          <div className="marquee-track flex w-max animate-marquee-left items-center gap-6 whitespace-nowrap px-4 pr-6">
            {ticker.map((tool, i) => (
              <span
                key={`${tool}-${i}`}
                className="flex items-center gap-2 font-mono text-xs text-zinc-400"
              >
                <span className="h-1 w-1 rounded-full bg-[#38BDF8]/70" />
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
