"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowLeft, FileText } from "lucide-react";
import { DEV_PROJECTS, SITE_CONFIG, SKILL_NODES } from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import {
  FlipWords,
  MovingBorderButton,
  Spotlight,
} from "@/components/ui/aceternity";
import { DevRobotStage } from "@/components/dev/DevRobotStage";

export function DevHeroSection() {
  const { setResumeOpen, playSfx } = useWorld();

  const roles = [
    "Aspiring Software Developer",
    "Full-Stack Web Builder",
    "AI & Automation Explorer",
    "Creative Technologist",
  ];

  return (
    <section
      id="dev-hero"
      data-cursor-zone="code"
      className="relative flex min-h-[94svh] items-center overflow-hidden border-b border-white/[0.07] bg-[#060608] pb-16 pt-28 sm:pt-32"
    >
      {/* Aceternity Diagonal Studio Spotlight Beam */}
      <Spotlight
        className="-top-32 left-0 md:-top-20 md:left-48"
        fill="#E4E4E7"
      />

      {/* Subtle architectural dot matrix with radial edge fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 68% 60% at 50% 42%, black 25%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 68% 60% at 50% 42%, black 25%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Editorial Identity Column */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-7"
          >
            {/* Quiet navigation & live availability line */}
            <div className="mb-7 flex flex-wrap items-center gap-3">
              <Link
                href="/"
                onClick={() => playSfx("click")}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] text-zinc-400 transition-colors hover:border-white/30 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Gateway
              </Link>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-3.5 py-1.5 font-mono text-[11px] text-zinc-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                NIAT × Yenepoya · B.Tech CSE (AI &amp; ML)
              </span>
            </div>

            {/* Bold Monumental Editorial Display Headline (inspired by reference hero) */}
            <h1 className="font-sans text-5xl font-bold leading-[0.94] tracking-[-0.04em] text-white sm:text-7xl lg:text-[5.25rem]">
              VIJAY
              <br />
              <span className="bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
                KUMAR G
              </span>
            </h1>

            {/* Aceternity FlipWords Kinetic Role */}
            <div className="mt-5 flex flex-wrap items-center gap-2 text-lg font-medium text-zinc-200 sm:text-2xl">
              <span className="font-mono text-sm text-[#38BDF8]">&gt;_</span>
              <FlipWords words={roles} className="text-white" />
            </div>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              2nd-year Computer Science Engineering (AI &amp; ML) student
              building clean full-stack web apps, strengthening C++ &amp; DSA,
              and exploring Remotion &amp; AI-assisted creative automation.
            </p>

            {/* Editorial Stats Strip (clean architectural numbers like reference hero) */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-white/[0.08] py-5 sm:flex sm:flex-wrap sm:items-center sm:gap-10">
              <div>
                <div className="font-sans text-2xl font-bold tracking-tight text-white sm:text-4xl">
                  0{DEV_PROJECTS.length}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 sm:tracking-[0.18em]">
                  Technical Tracks
                </div>
              </div>
              <div className="hidden h-9 w-px bg-white/[0.08] sm:block" />
              <div>
                <div className="font-sans text-2xl font-bold tracking-tight text-white sm:text-4xl">
                  {SKILL_NODES.length}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 sm:tracking-[0.18em]">
                  Tiered Skills &amp; Tools
                </div>
              </div>
              <div className="hidden h-9 w-px bg-white/[0.08] sm:block" />
              <div>
                <div className="font-sans text-2xl font-bold tracking-tight text-white sm:text-4xl">
                  2<span className="text-lg text-zinc-400 sm:text-xl">nd</span>
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 sm:tracking-[0.18em]">
                  Year · AI &amp; ML
                </div>
              </div>
            </div>

            {/* Clean Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MovingBorderButton
                beamColor="#38BDF8"
                onClick={() => {
                  playSfx("click");
                  document
                    .getElementById("dev-projects")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                innerClassName="px-6 py-3 text-xs"
              >
                <span>Explore Projects</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </MovingBorderButton>

              <button
                type="button"
                onClick={() => {
                  playSfx("click");
                  setResumeOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-5 py-3 font-mono text-xs text-zinc-300 transition-colors hover:border-white/30 hover:bg-white/[0.07] hover:text-white"
              >
                <FileText className="h-3.5 w-3.5" />
                View Resume
              </button>
            </div>
          </motion.div>

          {/* Right Live Interactive 3D Robot Standing on Dark Studio Table */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-5"
          >
            <DevRobotStage />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
