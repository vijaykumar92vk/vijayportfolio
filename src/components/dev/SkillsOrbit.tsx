"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Orbit, Cpu } from "lucide-react";
import { SKILL_NODES, SkillNode } from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import { cn } from "@/lib/utils";

const CATEGORIES: { id: "all" | SkillNode["category"]; label: string }[] = [
  { id: "all", label: "All Systems" },
  { id: "languages", label: "Languages" },
  { id: "frameworks", label: "Frameworks" },
  { id: "cloud", label: "Cloud & Backend" },
  { id: "creative", label: "Creative Tech" },
];

export function SkillsOrbit() {
  const { playSfx } = useWorld();
  const [filter, setFilter] = useState<"all" | SkillNode["category"]>("all");
  const [activeSkill, setActiveSkill] = useState<SkillNode>(SKILL_NODES[0]);

  const radii = { 1: 72, 2: 126, 3: 178 };

  return (
    <section id="dev-skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#CCFF00]">
              <Orbit className="h-4 w-4" />
              03 // SKILLS CONSTELLATION
            </span>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Full-stack{" "}
              <span className="text-[#00E5FF]">orbital stack.</span>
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
              {/* SVG Orbital Rings & Connection Line */}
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

                {/* Line from center core to active skill */}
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
                  CORE
                </span>
              </div>

              {/* Skill Nodes */}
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
                      opacity: matches ? 1 : 0.22,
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

          {/* Active Node Inspector Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0A0D0F]/90 p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-[#00E5FF]/35 bg-[#00E5FF]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#00E5FF]">
                  {activeSkill.category}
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

              {/* Proficiency Bar */}
              <div className="mt-6">
                <div className="mb-2 flex items-center justify-between font-mono text-xs">
                  <span className="text-zinc-400">PRODUCTION MASTERY</span>
                  <span className="font-bold text-[#CCFF00]">
                    {activeSkill.level}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    key={activeSkill.id}
                    initial={{ width: 0 }}
                    animate={{ width: `${activeSkill.level}%` }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-[#CCFF00] to-[#00E5FF]"
                  />
                </div>
              </div>

              {/* Deployed in */}
              <div className="mt-6">
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  Deployed In
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeSkill.usedIn.map((proj) => (
                    <span
                      key={proj}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-200"
                    >
                      {proj}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-8 border-t border-white/10 pt-4 font-mono text-[11px] text-zinc-500">
              Hover or tap any orbital node to inspect stack proficiency &
              real-world usage.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
