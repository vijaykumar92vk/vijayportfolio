"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Compass,
  MapPin,
  Megaphone,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import { CREATOR_EXPLORING, SITE_CONFIG } from "@/data/portfolio";
import { SpotlightCard, TracingBeam } from "@/components/ui/aceternity";

export function CreateAboutSection() {
  return (
    <section
      id="creator-about"
      className="relative border-b border-white/[0.07] bg-[#060608] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Sticky Editorial Portrait & Strategy Card (exact twin of DevAboutSection) */}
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
                      CREATE // STRATEGIST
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
                  <Megaphone className="h-3.5 w-3.5" />
                  Campus Media &amp; Leadership
                </div>
                <p className="mt-1.5 text-sm font-semibold text-white">
                  Media Club President · NIAT Mangalore Campus
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  Social Media Marketing &amp; Strategist handling the NIAT
                  Mangalore Media Page and the AWS Student Builder Group on
                  campus.
                </p>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Editorial Narrative + Aceternity TracingBeam */}
          <div className="min-w-0 lg:col-span-7">
            <TracingBeam>
              <div className="space-y-8">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55 }}
                >
                  <span className="font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">
                    01 // ABOUT &amp; MEDIA STRATEGY
                  </span>
                  <h2 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
                    Stories built to{" "}
                    <span className="text-[#38BDF8]">connect &amp; grow.</span>
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
                    I&apos;m a social media marketing &amp; strategist at{" "}
                    <span className="text-white font-medium">NIAT Mangalore</span>{" "}
                    and the{" "}
                    <span className="text-white font-medium">
                      Media Club President
                    </span>{" "}
                    of our campus. I handle the official{" "}
                    <span className="text-white font-medium">
                      NIAT Mangalore Media Page
                    </span>{" "}
                    and the{" "}
                    <span className="text-white font-medium">
                      AWS Student Builder Group
                    </span>{" "}
                    campus page—turning events and student stories into
                    high-reach visual media.
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                    On campus, I cover and conduct events around{" "}
                    <span className="text-zinc-200">content creation</span>,{" "}
                    <span className="text-zinc-200">
                      communication in content creation
                    </span>
                    , and{" "}
                    <span className="text-zinc-200">
                      helping students build their content profile
                    </span>
                    . My core craft centers on{" "}
                    <span className="text-zinc-200">
                      storytelling, thumbnail packaging, and scripting
                    </span>
                    , and I&apos;m currently working on a complete{" "}
                    <span className="text-zinc-200">
                      AI video making &amp; editing workflow
                    </span>
                    .
                  </p>
                </motion.div>

                {/* Focus & Strengths Spotlight Card */}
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
                      Core Focus &amp; Strategy Pillars
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {CREATOR_EXPLORING.map((item) => (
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

                {/* Two-Column Split Cards matching DevAboutSection */}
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
                      <Users className="h-4 w-4 text-[#38BDF8]" />
                      Pages &amp; Campus Events
                    </div>
                    <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-zinc-300">
                      <li className="flex gap-2.5">
                        <span className="mt-0.5 text-[#38BDF8]">→</span>
                        <span>
                          Manage content &amp; strategy for NIAT Mangalore Media
                          and AWS Student Builder Group
                        </span>
                      </li>
                      <li className="flex gap-2.5">
                        <span className="mt-0.5 text-[#38BDF8]">→</span>
                        <span>
                          Cover &amp; host events on content creation and
                          communication in content creation
                        </span>
                      </li>
                      <li className="flex gap-2.5">
                        <span className="mt-0.5 text-[#38BDF8]">→</span>
                        <span>
                          Guide students in building their personal content
                          profiles &amp; on-camera confidence
                        </span>
                      </li>
                    </ul>
                  </SpotlightCard>

                  <SpotlightCard
                    spotlightColor="rgba(52, 211, 153, 0.08)"
                    className="p-6"
                  >
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white">
                      <Video className="h-4 w-4 text-emerald-300" />
                      AI Video Making Workflow
                    </div>
                    <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-zinc-300">
                      <li className="flex gap-2.5">
                        <span className="mt-0.5 text-emerald-300">→</span>
                        <span>
                          Currently building a complete AI video making &amp;
                          editing pipeline from script to export
                        </span>
                      </li>
                      <li className="flex gap-2.5">
                        <span className="mt-0.5 text-emerald-300">→</span>
                        <span>
                          Combining storytelling, hook scripting &amp; thumbnail
                          design with AI-assisted rough cuts
                        </span>
                      </li>
                      <li className="flex gap-2.5">
                        <span className="mt-0.5 text-emerald-300">→</span>
                        <span>
                          Connecting Remotion &amp; automated captioning with
                          Premiere Pro / DaVinci Resolve polish
                        </span>
                      </li>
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
