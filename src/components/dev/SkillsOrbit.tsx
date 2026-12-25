"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Code2, Cpu, Database, Layout, Wrench } from "lucide-react";
import { SKILL_NODES, SkillLevel, SkillNode } from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import { APPLE_EASE, Reveal } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

interface SkillPillar {
  id: SkillNode["category"];
  index: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PILLARS: SkillPillar[] = [
  {
    id: "languages",
    index: "01",
    title: "Languages",
    subtitle: "Python, C++ & JavaScript core fluency",
    icon: Code2,
  },
  {
    id: "frontend",
    index: "02",
    title: "Frontend",
    subtitle: "Semantic HTML5, CSS3 & React interfaces",
    icon: Layout,
  },
  {
    id: "backend",
    index: "03",
    title: "Backend & DB",
    subtitle: "Node.js, Express APIs & SQLite storage",
    icon: Database,
  },
  {
    id: "cs_ai",
    index: "04",
    title: "CS & AI/ML",
    subtitle: "DSA, DBMS, OOP & AI/ML foundations",
    icon: Cpu,
  },
  {
    id: "tools",
    index: "05",
    title: "Tools & Video Tech",
    subtitle: "Git, GitHub, Remotion & Google Antigravity",
    icon: Wrench,
  },
];

const TIER_STYLE: Record<
  SkillLevel,
  { width: string; badge: string; bar: string }
> = {
  Proficient: {
    width: "92%",
    badge: "border-[#CCFF00]/40 bg-[#CCFF00]/10 text-[#CCFF00]",
    bar: "from-[#CCFF00] to-emerald-400",
  },
  "Working Knowledge": {
    width: "74%",
    badge: "border-[#00E5FF]/40 bg-[#00E5FF]/10 text-[#00E5FF]",
    bar: "from-[#00E5FF] to-sky-400",
  },
  Learning: {
    width: "54%",
    badge: "border-amber-300/35 bg-amber-300/10 text-amber-200",
    bar: "from-amber-300 to-orange-300",
  },
  Exploring: {
    width: "38%",
    badge: "border-purple-400/35 bg-purple-400/10 text-purple-300",
    bar: "from-purple-400 to-fuchsia-300",
  },
};

const TOOL_STRIP = [
  "Python",
  "C++",
  "JavaScript",
  "HTML5",
  "CSS3",
  "React.js",
  "Node.js",
  "Express.js",
  "SQLite",
  "DSA & DBMS",
  "Git & GitHub",
  "VS Code",
  "Remotion",
  "Google Antigravity",
];

/**
 * Interactive Horizontal Expanding Bento Capability Deck for BUILD
 * with spring expansion, keyboard navigation, mobile quick-switch pills,
 * and honest proficiency tier bars.
 */
export function SkillsOrbit() {
  const { playSfx } = useWorld();
  const reduced = useReducedMotion();
  const [activeId, setActiveId] = useState<SkillNode["category"]>("frontend");

  const ticker = [...TOOL_STRIP, ...TOOL_STRIP];

  const handlePillarKeyDown = (
    e: React.KeyboardEvent,
    idx: number,
    id: SkillNode["category"]
  ) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActiveId(id);
      playSfx("click");
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = PILLARS[(idx + 1) % PILLARS.length];
      setActiveId(next.id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = PILLARS[(idx - 1 + PILLARS.length) % PILLARS.length];
      setActiveId(prev.id);
    }
  };

  return (
    <section
      id="dev-skills"
      className="relative border-b border-white/[0.07] bg-[#050608] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#CCFF00]">
              02 // CAPABILITIES &amp; STACK
            </span>
            <h2 className="mt-2.5 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Technical{" "}
              <span className="text-[#00E5FF]">skills &amp; depth.</span>
            </h2>
          </div>

          {/* Proficiency Legend Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                "Proficient",
                "Working Knowledge",
                "Learning",
                "Exploring",
              ] as SkillLevel[]
            ).map((level) => (
              <span
                key={level}
                className={cn(
                  "rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider",
                  TIER_STYLE[level].badge
                )}
              >
                {level}
              </span>
            ))}
          </div>
        </Reveal>

        {/* Quick Category Switcher Pills (great on phone & keyboard navigation) */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mb-4 flex flex-wrap gap-2 lg:hidden"
        >
          {PILLARS.map((pillar) => {
            const active = activeId === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveId(pillar.id);
                  playSfx("click");
                }}
                className={cn(
                  "relative rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors",
                  active
                    ? "border-[#CCFF00] bg-[#CCFF00] font-semibold text-black"
                    : "border-white/12 bg-white/[0.03] text-zinc-400 hover:text-white"
                )}
              >
                {pillar.index} · {pillar.title}
              </button>
            );
          })}
        </div>

        {/* Expanding Bento Accordion Deck */}
        <div className="flex flex-col gap-3.5 lg:h-[450px] lg:flex-row">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            const isActive = activeId === pillar.id;
            const pillarSkills = SKILL_NODES.filter(
              (s) => s.category === pillar.id
            );

            return (
              <motion.div
                key={pillar.id}
                layout={!reduced}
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
                  flexGrow: isActive ? 3.3 : 1,
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 30,
                }}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onKeyDown={(e) => handlePillarKeyDown(e, idx, pillar.id)}
                className={cn(
                  "group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[28px] border p-5 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CCFF00] sm:p-6 lg:basis-0",
                  isActive
                    ? "bento-surface-dev border-[#CCFF00]/30 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.85)]"
                    : "border-white/[0.08] bg-[#090B0F] hover:border-white/18",
                  !isActive && "hidden lg:flex"
                )}
              >
                {/* Top hairline light beam on active card */}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#CCFF00] to-transparent"
                  />
                )}

                {/* Card Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span
                      className={cn(
                        "font-mono text-[11px] tracking-[0.22em]",
                        isActive ? "text-[#CCFF00]" : "text-zinc-500"
                      )}
                    >
                      {pillar.index}
                    </span>
                    <h3 className="mt-1.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      {pillar.subtitle}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300",
                      isActive
                        ? "border-[#CCFF00]/40 bg-[#CCFF00]/10 text-[#CCFF00]"
                        : "border-white/10 bg-white/[0.03] text-zinc-500 group-hover:text-zinc-200"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                {/* Expanded Interactive Skill Rows */}
                <AnimatePresence mode="wait">
                  {isActive ? (
                    <motion.div
                      key={`content-${pillar.id}`}
                      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                      animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                      transition={{ duration: 0.28, ease: APPLE_EASE }}
                      className="mt-5 space-y-3 overflow-y-auto pr-1"
                    >
                      {pillarSkills.map((sk, sIdx) => {
                        const meta = TIER_STYLE[sk.proficiency];
                        return (
                          <motion.div
                            key={sk.id}
                            initial={
                              reduced ? { opacity: 0 } : { opacity: 0, y: 8 }
                            }
                            animate={
                              reduced ? { opacity: 1 } : { opacity: 1, y: 0 }
                            }
                            transition={{
                              duration: 0.3,
                              delay: reduced ? 0 : sIdx * 0.05,
                              ease: APPLE_EASE,
                            }}
                            className="rounded-2xl border border-white/[0.07] bg-black/50 p-3.5 transition-colors hover:border-white/15"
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

                            <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-400">
                              {sk.tagline}
                            </p>

                            {/* Animated level bar */}
                            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
                              <motion.div
                                initial={{ width: reduced ? meta.width : 0 }}
                                animate={{ width: meta.width }}
                                transition={{
                                  duration: reduced ? 0 : 0.65,
                                  delay: reduced ? 0 : 0.08 + sIdx * 0.05,
                                  ease: APPLE_EASE,
                                }}
                                className={cn(
                                  "h-full rounded-full bg-gradient-to-r",
                                  meta.bar
                                )}
                              />
                            </div>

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
                          </motion.div>
                        );
                      })}
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`collapsed-${pillar.id}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-6 hidden flex-col gap-3 lg:flex"
                    >
                      <div className="flex flex-wrap gap-1.5">
                        {pillarSkills.map((sk) => (
                          <span
                            key={sk.id}
                            className="rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-1 font-mono text-[10px] text-zinc-400"
                          >
                            {sk.name}
                          </span>
                        ))}
                      </div>
                      <span className="border-t border-white/[0.06] pt-3 font-mono text-[10px] uppercase tracking-widest text-zinc-500 transition-colors group-hover:text-[#CCFF00]">
                        Hover or press Enter →
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Clean Monochrome Tool Ticker */}
        <div className="relative mt-10 overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.015] py-3.5">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#050608] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#050608] to-transparent" />
          <div className="marquee-track flex w-max animate-marquee-left items-center gap-8 px-4 pr-8">
            {ticker.map((tool, i) => (
              <span
                key={`${tool}-${i}`}
                className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-zinc-400 transition-colors hover:text-white"
              >
                <span className="h-1 w-1 rounded-full bg-[#CCFF00]/75" />
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
