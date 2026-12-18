"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, Compass, Target, Sparkles, MapPin } from "lucide-react";
import {
  CAREER_GOALS,
  CURRENTLY_EXPLORING,
  SITE_CONFIG,
} from "@/data/portfolio";
import { SpotlightCard, TracingBeam } from "@/components/ui/aceternity";

export function DevAboutSection() {
  return (
    <section
      id="dev-about"
      className="relative border-b border-white/[0.07] bg-[#060608] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Sticky Editorial Portrait & Education Card (inspired by reference About split) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="min-w-0 lg:sticky lg:top-28 lg:col-span-5"
          >
            <SpotlightCard
              spotlightColor="rgba(56, 189, 248, 0.12)"
              className="p-3"
            >
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl bg-zinc-950">
                <Image
                  src="/images/vijay-portrait.jpg"
                  alt={SITE_CONFIG.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover grayscale-[22%] transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/20 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                      BUILD // PROFILE
                    </p>
                    <p className="mt-0.5 text-lg font-semibold text-white">
                      {SITE_CONFIG.name}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/70 px-2.5 py-1 font-mono text-[10px] text-zinc-300 backdrop-blur-md">
                    <MapPin className="h-3 w-3 text-[#38BDF8]" />
                    Mangalore
                  </span>
                </div>
              </div>

              <div className="mt-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#38BDF8]">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Education
                </div>
                <p className="mt-1.5 text-sm font-semibold text-white">
                  {SITE_CONFIG.education.degree}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  {SITE_CONFIG.education.year} ·{" "}
                  {SITE_CONFIG.education.institution}
                </p>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Editorial Narrative + Aceternity TracingBeam */}
          <div className="min-w-0 lg:col-span-7">
            <TracingBeam>
              <div className="space-y-8">
                {/* Clean Hey! Editorial Statement */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55 }}
                >
                  <span className="font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">
                    01 // ABOUT ME
                  </span>
                  <h2 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
                    Hey! I&apos;m{" "}
                    <span className="text-[#38BDF8]">Vijay.</span>
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
                    {SITE_CONFIG.positioningStatement}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                    {SITE_CONFIG.introduction}
                  </p>
                </motion.div>

                {/* Currently Exploring Spotlight Card */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55 }}
                >
                  <SpotlightCard
                    spotlightColor="rgba(56, 189, 248, 0.1)"
                    className="p-6 sm:p-7"
                  >
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#38BDF8]">
                      <Compass className="h-4 w-4" />
                      Currently Exploring
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {CURRENTLY_EXPLORING.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/[0.09] bg-white/[0.03] px-3.5 py-1.5 text-xs text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>

                {/* Short-Term & Long-Term Direction Split */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55 }}
                  className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                >
                  <SpotlightCard
                    spotlightColor="rgba(255, 255, 255, 0.08)"
                    className="p-6"
                  >
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white">
                      <Target className="h-4 w-4 text-[#38BDF8]" />
                      Short-Term Focus
                    </div>
                    <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-zinc-300">
                      {CAREER_GOALS.shortTerm.map((goal) => (
                        <li key={goal} className="flex gap-2.5">
                          <span className="mt-0.5 text-[#38BDF8]">→</span>
                          <span>{goal}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>

                  <SpotlightCard
                    spotlightColor="rgba(204, 255, 0, 0.08)"
                    className="p-6"
                  >
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white">
                      <Sparkles className="h-4 w-4 text-emerald-300" />
                      Long-Term Vision
                    </div>
                    <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-zinc-300">
                      {CAREER_GOALS.longTerm.map((goal) => (
                        <li key={goal} className="flex gap-2.5">
                          <span className="mt-0.5 text-emerald-300">→</span>
                          <span>{goal}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </motion.div>
              </div>
            </TracingBeam>
          </div>
        </div>
      </div>
    </section>
  );
}
