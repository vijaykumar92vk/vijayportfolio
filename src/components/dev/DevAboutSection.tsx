"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Compass,
  GraduationCap,
  MapPin,
  Sparkles,
  Target,
} from "lucide-react";
import {
  CAREER_GOALS,
  CURRENTLY_EXPLORING,
  SITE_CONFIG,
} from "@/data/portfolio";
import {
  APPLE_EASE,
  BentoSurface,
  Reveal,
  StaggerBento,
  StaggerTile,
} from "@/components/ui/motion";

export function DevAboutSection() {
  const reduced = useReducedMotion();

  return (
    <section
      id="dev-about"
      className="relative border-b border-white/[0.07] bg-[#050608] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#CCFF00]">
              01 // ENGINEERING PROFILE
            </span>
            <h2 className="mt-2.5 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Hey! I&apos;m{" "}
              <span className="bg-gradient-to-r from-[#CCFF00] to-[#00E5FF] bg-clip-text text-transparent">
                Vijay.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Combining computer science fundamentals, full-stack web craft, and
            AI-powered video automation from Mangalore, India.
          </p>
        </Reveal>

        {/* Asymmetric Bento Grid */}
        <StaggerBento className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Left Tall Portrait + Education Tile */}
          <StaggerTile className="lg:col-span-4 lg:row-span-2">
            <BentoSurface
              theme="dev"
              spotlightColor="rgba(0, 229, 255, 0.12)"
              className="flex h-full flex-col justify-between p-3.5"
            >
              <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[22px] bg-zinc-950">
                <Image
                  src="/images/vijay-portrait.jpg"
                  alt={SITE_CONFIG.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover grayscale-[20%] transition-all duration-700 group-hover:scale-[1.04] group-hover:grayscale-0"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050608] via-[#050608]/20 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#CCFF00]">
                      BUILD // IDENTITY
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-white">
                      {SITE_CONFIG.name}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/70 px-2.5 py-1 font-mono text-[10px] text-zinc-200 backdrop-blur-md">
                    <MapPin className="h-3 w-3 text-[#00E5FF]" />
                    Mangalore
                  </span>
                </div>
              </div>

              <div className="mt-3 rounded-[20px] border border-white/[0.07] bg-black/45 p-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#00E5FF]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    Education
                  </span>
                  <span className="rounded-full border border-[#CCFF00]/30 bg-[#CCFF00]/10 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase text-[#CCFF00]">
                    {SITE_CONFIG.education.year}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-white">
                  {SITE_CONFIG.education.degree}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  {SITE_CONFIG.education.institution}
                </p>
              </div>
            </BentoSurface>
          </StaggerTile>

          {/* Right Top: Narrative Statement Tile */}
          <StaggerTile className="lg:col-span-8">
            <BentoSurface
              theme="dev"
              spotlightColor="rgba(204, 255, 0, 0.08)"
              className="p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-2">
                {SITE_CONFIG.identities.slice(0, 3).map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-300"
                  >
                    {role}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-base leading-relaxed text-zinc-200 sm:text-lg">
                {SITE_CONFIG.positioningStatement}
              </p>
              <p className="mt-3.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                {SITE_CONFIG.introduction}
              </p>
            </BentoSurface>
          </StaggerTile>

          {/* Right Middle: Currently Exploring Interactive Chips Bento */}
          <StaggerTile className="lg:col-span-8">
            <BentoSurface
              theme="dev"
              spotlightColor="rgba(0, 229, 255, 0.1)"
              className="p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#00E5FF]">
                  <Compass className="h-4 w-4" />
                  Currently Exploring
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  {CURRENTLY_EXPLORING.length} ACTIVE TRACKS
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {CURRENTLY_EXPLORING.map((item, i) => (
                  <motion.span
                    key={item}
                    whileHover={reduced ? undefined : { y: -2, scale: 1.02 }}
                    transition={{ duration: 0.2, ease: APPLE_EASE }}
                    className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.03] px-3.5 py-1.5 text-xs text-zinc-200 transition-colors hover:border-[#CCFF00]/40 hover:bg-[#CCFF00]/[0.07] hover:text-white"
                  >
                    <span className="font-mono text-[10px] text-[#00E5FF]">
                      0{i + 1}
                    </span>
                    <span>{item}</span>
                  </motion.span>
                ))}
              </div>
            </BentoSurface>
          </StaggerTile>

          {/* Bottom Row: Short-Term Focus + Long-Term Vision Bento Cards */}
          <StaggerTile className="lg:col-span-6">
            <BentoSurface
              theme="dev"
              spotlightColor="rgba(0, 229, 255, 0.11)"
              className="h-full p-6 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white">
                  <Target className="h-4 w-4 text-[#00E5FF]" />
                  Short-Term Focus
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#00E5FF]">
                  NOW
                </span>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-zinc-300">
                {CAREER_GOALS.shortTerm.map((goal, idx) => (
                  <li
                    key={goal}
                    className="flex items-start gap-3 rounded-2xl border border-white/[0.05] bg-black/35 px-3.5 py-2.5"
                  >
                    <span className="mt-0.5 font-mono text-[11px] font-semibold text-[#00E5FF]">
                      0{idx + 1}
                    </span>
                    <span className="text-xs sm:text-sm">{goal}</span>
                  </li>
                ))}
              </ul>
            </BentoSurface>
          </StaggerTile>

          <StaggerTile className="lg:col-span-6">
            <BentoSurface
              theme="dev"
              spotlightColor="rgba(204, 255, 0, 0.11)"
              className="h-full p-6 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white">
                  <Sparkles className="h-4 w-4 text-[#CCFF00]" />
                  Long-Term Vision
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#CCFF00]">
                  HORIZON
                </span>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-zinc-300">
                {CAREER_GOALS.longTerm.map((goal, idx) => (
                  <li
                    key={goal}
                    className="flex items-start gap-3 rounded-2xl border border-white/[0.05] bg-black/35 px-3.5 py-2.5"
                  >
                    <span className="mt-0.5 font-mono text-[11px] font-semibold text-[#CCFF00]">
                      0{idx + 1}
                    </span>
                    <span className="text-xs sm:text-sm">{goal}</span>
                  </li>
                ))}
              </ul>
            </BentoSurface>
          </StaggerTile>
        </StaggerBento>
      </div>
    </section>
  );
}
