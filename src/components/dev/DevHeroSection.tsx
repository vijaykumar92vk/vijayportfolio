"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Clapperboard,
  Code2,
  Cpu,
  FileText,
  Github,
  MapPin,
  Terminal,
} from "lucide-react";
import { DEV_PROJECTS, SITE_CONFIG, SKILL_NODES } from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import {
  FlipWords,
  MovingBorderButton,
  Spotlight,
} from "@/components/ui/aceternity";
import {
  AmbientOrb,
  APPLE_EASE,
  BentoArrowBadge,
  BentoSurface,
  CountUpValue,
  LiveClockDisplay,
  StaggerBento,
  StaggerTile,
} from "@/components/ui/motion";
import { DevRobotStage } from "@/components/dev/DevRobotStage";

export function DevHeroSection() {
  const router = useRouter();
  const reduced = useReducedMotion();
  const { setResumeOpen, setMode, playSfx } = useWorld();

  const roles = [
    "Aspiring Software Developer",
    "Full-Stack Web Builder",
    "AI & Automation Explorer",
    "Creative Technologist",
  ];

  const scrollTo = (id: string) => {
    playSfx("click");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="dev-hero"
      data-cursor-zone="code"
      className="relative overflow-hidden border-b border-white/[0.07] bg-[#050608] pb-16 pt-24 sm:pb-20 sm:pt-28"
    >
      {/* Subtle studio lighting & technical dot matrix */}
      <Spotlight
        className="-top-32 left-0 md:-top-20 md:left-48"
        fill="#E4E4E7"
      />
      <AmbientOrb
        color="rgba(204, 255, 0, 0.08)"
        className="-left-24 top-20 h-96 w-96"
      />
      <AmbientOrb
        color="rgba(0, 229, 255, 0.07)"
        className="-right-24 top-44 h-[26rem] w-[26rem]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 72% 62% at 50% 38%, black 22%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 72% 62% at 50% 38%, black 22%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Varied-Size Bento Dashboard Hero (7 + 5) */}
        <StaggerBento className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Card 1: Primary Identity & Command Bento Card */}
          <StaggerTile className="lg:col-span-7">
            <BentoSurface
              theme="dev"
              hoverLift={false}
              spotlightColor="rgba(204, 255, 0, 0.09)"
              className="flex h-full flex-col justify-between p-6 sm:p-8 lg:p-10"
            >
              <div>
                {/* Top utility strip */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Link
                      href="/"
                      onClick={() => playSfx("click")}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Gateway
                    </Link>
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#CCFF00]/25 bg-[#CCFF00]/[0.07] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#CCFF00]">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#CCFF00]" />
                      BUILD // ENGINEERING OS
                    </span>
                  </div>

                  <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 sm:inline">
                    NIAT × YENEPOYA
                  </span>
                </div>

                {/* Display Title */}
                <motion.h1
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: APPLE_EASE }}
                  className="mt-8 font-sans text-5xl font-bold leading-[0.92] tracking-[-0.045em] text-white sm:text-6xl xl:text-[5rem]"
                >
                  VIJAY{" "}
                  <span className="bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
                    KUMAR G
                  </span>
                </motion.h1>

                {/* Kinetic Role */}
                <div className="mt-4 flex flex-wrap items-center gap-2.5 text-lg font-medium text-zinc-200 sm:text-2xl">
                  <span className="inline-flex items-center rounded-md border border-[#CCFF00]/30 bg-[#CCFF00]/10 px-2 py-0.5 font-mono text-xs font-semibold text-[#CCFF00]">
                    &gt;_
                  </span>
                  <FlipWords words={roles} className="text-white" />
                </div>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                  2nd-year B.Tech Computer Science Engineering (AI &amp; ML)
                  student building clean full-stack web apps, strengthening C++
                  &amp; DSA, and exploring Remotion &amp; AI-assisted creative
                  automation.
                </p>
              </div>

              {/* Primary CTA & Direct Jump Pills */}
              <div className="mt-8 space-y-5 border-t border-white/[0.07] pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  <MovingBorderButton
                    beamColor="#CCFF00"
                    onClick={() => scrollTo("dev-projects")}
                    innerClassName="px-6 py-3 text-xs font-semibold"
                  >
                    <span>Explore Projects</span>
                    <ArrowDown className="h-3.5 w-3.5 text-[#CCFF00]" />
                  </MovingBorderButton>

                  <button
                    type="button"
                    onClick={() => {
                      playSfx("click");
                      setResumeOpen(true);
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-5 py-3 font-mono text-xs text-zinc-200 transition-all hover:border-white/35 hover:bg-white hover:text-black"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    View Resume
                  </button>
                </div>

                {/* Direct Jump Micro-Nav */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    Jump:
                  </span>
                  {[
                    { label: "Profile", id: "dev-about" },
                    { label: "Skills", id: "dev-skills" },
                    { label: "Projects", id: "dev-projects" },
                    { label: "Code Lab", id: "dev-lab" },
                    { label: "GitHub", id: "dev-github" },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollTo(item.id)}
                      className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1 font-mono text-[11px] text-zinc-400 transition-colors hover:border-[#CCFF00]/40 hover:bg-[#CCFF00]/10 hover:text-white"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </BentoSurface>
          </StaggerTile>

          {/* Card 2: Interactive 3D Hardware Showcase Bento Card */}
          <StaggerTile className="lg:col-span-5">
            <BentoSurface
              theme="dev"
              hoverLift={false}
              spotlightColor="rgba(0, 229, 255, 0.12)"
              className="flex h-full flex-col justify-between p-4 sm:p-5"
            >
              <div className="flex items-center justify-between px-2 pt-1">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                  <Cpu className="h-3.5 w-3.5 text-[#00E5FF]" />
                  INTERACTIVE STUDIO UNIT
                </span>
                <span className="rounded-full border border-white/10 bg-black/50 px-2.5 py-0.5 font-mono text-[10px] text-zinc-400">
                  3D WEBGL
                </span>
              </div>

              <div className="my-auto py-1">
                <DevRobotStage />
              </div>
            </BentoSurface>
          </StaggerTile>

          {/* Row 2: Varied-Size Telemetry Bento Row (4 + 4 + 4) */}
          {/* Card 3: Live Location, Status & IST Clock Widget */}
          <StaggerTile className="sm:col-span-6 lg:col-span-4">
            <BentoSurface
              theme="dev"
              spotlightColor="rgba(0, 229, 255, 0.1)"
              className="flex h-full flex-col justify-between p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                  <MapPin className="h-3.5 w-3.5 text-[#00E5FF]" />
                  {SITE_CONFIG.location}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  ONLINE
                </span>
              </div>

              <div className="my-5">
                <div className="font-mono text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  <LiveClockDisplay />
                </div>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  INDIA STANDARD TIME ({SITE_CONFIG.timezoneLabel})
                </p>
              </div>

              <p className="border-t border-white/[0.07] pt-3.5 text-xs leading-relaxed text-zinc-400">
                {SITE_CONFIG.availability}
              </p>
            </BentoSurface>
          </StaggerTile>

          {/* Card 4: Clickable Bento Metric Tiles */}
          <StaggerTile className="sm:col-span-6 lg:col-span-4">
            <BentoSurface
              theme="dev"
              hoverLift={false}
              spotlightColor="rgba(204, 255, 0, 0.1)"
              className="flex h-full flex-col justify-between p-5 sm:p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                  SNAPSHOT METRICS
                </span>
                <Code2 className="h-3.5 w-3.5 text-[#CCFF00]" />
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {[
                  {
                    value: DEV_PROJECTS.length,
                    prefix: "0",
                    suffix: "",
                    label: "Projects",
                    target: "dev-projects",
                  },
                  {
                    value: SKILL_NODES.length,
                    prefix: "",
                    suffix: "",
                    label: "Skills",
                    target: "dev-skills",
                  },
                  {
                    value: 2,
                    prefix: "",
                    suffix: "nd",
                    label: "Year AI/ML",
                    target: "dev-about",
                  },
                ].map((stat) => (
                  <button
                    key={stat.label}
                    type="button"
                    onClick={() => scrollTo(stat.target)}
                    className="group/stat rounded-2xl border border-white/[0.07] bg-black/45 p-3 text-left transition-all duration-200 hover:border-[#CCFF00]/40 hover:bg-[#CCFF00]/[0.06]"
                  >
                    <div className="font-sans text-2xl font-bold tracking-tight text-white transition-colors group-hover/stat:text-[#CCFF00] sm:text-3xl">
                      <CountUpValue
                        value={stat.value}
                        prefix={stat.prefix}
                        suffix={stat.suffix}
                      />
                    </div>
                    <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
                      {stat.label}
                    </div>
                  </button>
                ))}
              </div>

              <p className="mt-4 font-mono text-[10px] text-zinc-500">
                B.Tech CSE (AI &amp; ML) · Full-Stack &amp; Remotion R&amp;D
              </p>
            </BentoSurface>
          </StaggerTile>

          {/* Card 5: Direct Shortcuts & World Flip Bento */}
          <StaggerTile className="sm:col-span-12 lg:col-span-4">
            <BentoSurface
              theme="dev"
              hoverLift={false}
              spotlightColor="rgba(255, 255, 255, 0.08)"
              className="flex h-full flex-col justify-between p-5 sm:p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                  DIRECT NAVIGATION
                </span>
                <Terminal className="h-3.5 w-3.5 text-[#00E5FF]" />
              </div>

              <div className="mt-4 space-y-2">
                <a
                  href={SITE_CONFIG.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playSfx("click")}
                  className="group flex items-center justify-between rounded-2xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5 transition-all hover:border-white/20 hover:bg-white/[0.06]"
                >
                  <span className="flex items-center gap-2.5 text-xs font-medium text-zinc-200 group-hover:text-white">
                    <Github className="h-4 w-4 text-[#CCFF00]" />
                    <span>github.com/{SITE_CONFIG.githubUsername}</span>
                  </span>
                  <BentoArrowBadge theme="dev" size="sm" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    playSfx("switchCreator");
                    setMode("creator");
                    router.push("/create");
                  }}
                  data-cursor-zone="content"
                  className="group flex w-full items-center justify-between rounded-2xl border border-[#FF7A45]/25 bg-gradient-to-r from-[#FF7A45]/[0.09] to-transparent px-3.5 py-2.5 text-left transition-all hover:border-[#FF7A45]/55 hover:from-[#FF7A45]/20"
                >
                  <span className="flex items-center gap-2.5 text-xs font-medium text-zinc-100">
                    <Clapperboard className="h-4 w-4 text-[#FF9B6A]" />
                    <span>Open CREATE Studio (Media &amp; Films)</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#FF9B6A] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </BentoSurface>
          </StaggerTile>
        </StaggerBento>
      </div>
    </section>
  );
}
