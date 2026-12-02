"use client";

import React from "react";
import { Compass, GraduationCap, Target, Sparkles, Cpu } from "lucide-react";
import {
  CAREER_GOALS,
  CURRENTLY_EXPLORING,
  SITE_CONFIG,
} from "@/data/portfolio";

export function ExploringAndGoals() {
  return (
    <section id="dev-exploring" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#00E5FF]">
            <Compass className="h-4 w-4" />
            03 // EDUCATION, EXPLORATION &amp; DIRECTION
          </span>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Where engineering meets{" "}
            <span className="text-[#CCFF00]">creative automation.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Education + AI Automation Long-Term Vision */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <div className="rounded-3xl border border-white/10 bg-[#0A0D0F]/90 p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#CCFF00]">
                <GraduationCap className="h-4 w-4" />
                Education
              </div>
              <h3 className="mt-3 text-xl font-bold text-white">
                {SITE_CONFIG.education.degree}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#00E5FF]">
                {SITE_CONFIG.education.year} ·{" "}
                {SITE_CONFIG.education.shortInstitution}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                {SITE_CONFIG.education.institution}
              </p>
            </div>

            <div className="rounded-3xl border border-[#00E5FF]/25 bg-gradient-to-br from-[#0A1014] to-[#080B0D] p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00E5FF]">
                <Cpu className="h-4 w-4" />
                Long-Term AI &amp; Automation Vision
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-200">
                Develop complete video editing automation systems that handle
                repetitive post-production tasks—identifying engaging moments,
                extracting short-form clips, adding captions, and rendering
                publish-ready videos with minimal manual intervention.
              </p>
            </div>
          </div>

          {/* Currently Exploring + Short/Long Term Career Goals */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-[#0A0D0F]/90 p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#CCFF00]">
                <Sparkles className="h-4 w-4" />
                Currently Exploring
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
                {CURRENTLY_EXPLORING.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1 text-xs text-[#CCFF00]">▹</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-5 rounded-3xl border border-white/10 bg-[#0A0D0F]/90 p-6">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00E5FF]">
                  <Target className="h-4 w-4" />
                  Short-Term Goals
                </div>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-300">
                  {CAREER_GOALS.shortTerm.map((g) => (
                    <li key={g} className="flex items-start gap-2">
                      <span className="text-[#00E5FF]">•</span>
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/10 pt-4">
                <div className="font-mono text-xs uppercase tracking-widest text-[#CCFF00]">
                  Long-Term Direction
                </div>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-300">
                  {CAREER_GOALS.longTerm.map((g) => (
                    <li key={g} className="flex items-start gap-2">
                      <span className="text-[#CCFF00]">•</span>
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
