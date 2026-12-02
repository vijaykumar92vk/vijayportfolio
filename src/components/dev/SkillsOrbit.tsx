"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Orbit, Cpu } from "lucide-react";
import { SKILL_NODES, SkillLevel, SkillNode } from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import { cn } from "@/lib/utils";

const CATEGORIES: { id: "all" | SkillNode["category"]; label: string }[] = [
  { id: "all", label: "All Skills" },
  { id: "languages", label: "Languages" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend & DB" },
  { id: "cs_ai", label: "CS & AI/ML" },
  { id: "tools", label: "Tools & Automation" },
];

const PROFICIENCY_META: Record<
  SkillLevel,
  { steps: number; badgeClass: string; note: string }
> = {
  Proficient: {
    steps: 4,
    badgeClass: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
    note: "Confident building clean, responsive interfaces independently",
  },
  "Working Knowledge": {
    steps: 3,
    badgeClass: "border-[#CCFF00]/40 bg-[#CCFF00]/10 text-[#CCFF00]",
    note: "Actively used across coursework, assignments & personal builds",
  },
  Learning: {
    steps: 2,
    badgeClass: "border-[#00E5FF]/40 bg-[#00E5FF]/10 text-[#00E5FF]",
    note: "Building solid foundations through hands-on practice & projects",
  },
  Exploring: {
    steps: 1,
    badgeClass: "border-purple-400/40 bg-purple-400/10 text-purple-300",
    note: "Experimenting with emerging tools & future creative workflows",
  },
};

export function SkillsOrbit() {
  const { playSfx } = useWorld();
  const [filter, setFilter] = useState<"all" | SkillNode["category"]>("all");
  const [activeSkill, setActiveSkill] = useState<SkillNode>(SKILL_NODES[0]);

  const radii = { 1: 72, 2: 126, 3: 178 };
  const activeMeta = PROFICIENCY_META[activeSkill.proficiency];

  return (
    <section id="dev-skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#CCFF00]">
              <Orbit className="h-4 w-4" />
              02 // TECHNICAL SKILLS CONSTELLATION
            </span>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Honest stack,{" "}
              <span className="text-[#00E5FF]">clearly tiered.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  playSfx("click");
                  setFilter(cat.id);
                }}
                className={cn(
                  "rounded-lg border px-3 py-1.5 font-mono text-[11px] transition-colors",
                  filter === cat.id
                    ? "border-[#00E5FF]/60 bg-[#00E5FF]/15 text-[#00E5FF]"
                    : "border-white/10 bg-white/[0.02] text-zinc-400 hover:text-white"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Interactive Orbital Constellation */}
          <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-[#080B0D]/90 p-4 lg:col-span-7">
            <div className="relative h-[390px] w-[390px] max-w-full">
              <svg
                viewBox="0 0 400 400"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                {[72, 126, 178].map((r, i) => (
                  <circle
                    key={r}
                    cx="200"
                    cy="200"
                    r={r}
                    fill="none"
                    stroke={
                      i === 0
                        ? "rgba(204,255,0,0.22)"
                        : i === 1
                        ? "rgba(0,229,255,0.2)"
                        : "rgba(255,255,255,0.1)"
                    }
                    strokeDasharray={i === 1 ? "4 6" : undefined}
                  />
                ))}

                {(() => {
                  const r = radii[activeSkill.orbit];
                  const rad = (activeSkill.angle * Math.PI) / 180;
                  const x = 200 + Math.cos(rad) * r;
                  const y = 200 + Math.sin(rad) * r;
                  return (
                    <line
                      x1="200"
                      y1="200"
                      x2={x}
                      y2={y}
                      stroke="#CCFF00"
                      strokeWidth="1.5"
                      strokeOpacity="0.65"
                    />
                  );
                })()}
              </svg>

              {/* Center Core */}
              <div className="absolute left-1/2 top-1/2 z-10 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#CCFF00]/50 bg-[#0B0F12] shadow-dev-glow">
                <Cpu className="h-5 w-5 text-[#CCFF00]" />
                <span className="mt-1 font-mono text-[9px] uppercase tracking-widest text-zinc-300">
                  CSE·AI
                </span>
              </div>

              {SKILL_NODES.map((skill) => {
                const r = radii[skill.orbit];
                const rad = (skill.angle * Math.PI) / 180;
                const leftPct = 50 + (Math.cos(rad) * r) / 4;
                const topPct = 50 + (Math.sin(rad) * r) / 4;
                const matches = filter === "all" || skill.category === filter;
                const isSelected = activeSkill.id === skill.id;

                return (
                  <motion.button
                    key={skill.id}
                    type="button"
                    onMouseEnter={() => {
                      setActiveSkill(skill);
                      playSfx("hover");
                    }}
                    onClick={() => {
                      setActiveSkill(skill);
                      playSfx("click");
                    }}
                    animate={{
                      opacity: matches ? 1 : 0.2,
                      scale: isSelected ? 1.12 : 1,
                    }}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                    }}
                    className={cn(
                      "absolute z-20 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[11px] transition-colors",
                      isSelected
                        ? "border-[#CCFF00] bg-[#CCFF00] font-bold text-black shadow-dev-glow"
                        : "border-white/15 bg-[#0C1014]/95 text-zinc-200 hover:border-[#00E5FF]/60 hover:text-white"
                    )}
                  >
                    {skill.name}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Active Node Inspector with Honest Proficiency Tier */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0A0D0F]/90 p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={cn(
                    "rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest",
                    activeMeta.badgeClass
                  )}
                >
                  {activeSkill.proficiency}
                </span>
                <span className="font-mono text-xs text-zinc-500">
                  ORBIT 0{activeSkill.orbit}
                </span>
              </div>

              <h3 className="mt-5 text-3xl font-bold text-white">
                {activeSkill.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {activeSkill.tagline}
              </p>

              {/* 4-Step Credible Proficiency Tier Bar */}
              <div className="mt-6">
                <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  <span>CURRENT STAGE</span>
                  <span className="text-white">{activeSkill.proficiency}</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {["Exploring", "Learning", "Working Knowledge", "Proficient"].map(
                    (tier, idx) => (
                      <div key={tier} className="space-y-1">
                        <div
                          className={cn(
                            "h-2 rounded-full transition-colors",
                            idx < activeMeta.steps
                              ? "bg-gradient-to-r from-[#CCFF00] to-[#00E5FF]"
                              : "bg-white/10"
                          )}
                        />
                        <p className="truncate font-mono text-[9px] text-zinc-500">
                          {tier.split(" ")[0]}
                        </p>
                      </div>
                    )
                  )}
                </div>
                <p className="mt-2.5 text-xs text-zinc-400">{activeMeta.note}</p>
              </div>

              {/* Core Topics & Sub-Skills */}
              <div className="mt-6">
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  Covered Concepts &amp; Tools
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeSkill.subSkills.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-8 border-t border-white/10 pt-4 font-mono text-[11px] text-zinc-500">
              Hover or click any node to inspect honest proficiency stage &amp;
              hands-on concepts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
