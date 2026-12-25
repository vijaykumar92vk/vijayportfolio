"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Compass,
  MapPin,
  Megaphone,
  Users,
  Video,
} from "lucide-react";
import { CREATOR_EXPLORING, SITE_CONFIG } from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import {
  APPLE_EASE,
  BentoArrowBadge,
  BentoSurface,
  Reveal,
  StaggerBento,
  StaggerTile,
} from "@/components/ui/motion";

export function CreateAboutSection() {
  const reduced = useReducedMotion();
  const { playSfx } = useWorld();

  return (
    <section
      id="creator-about"
      className="relative border-b border-white/[0.07] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#FF9B6A]">
              01 // MEDIA STRATEGY &amp; LEADERSHIP
            </span>
            <h2 className="mt-2.5 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Stories built to{" "}
              <span className="font-editorial font-normal italic text-[#FF9B6A]">
                connect &amp; grow.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Turning campus communities, travel narratives, and AI video
            pipelines into memorable visual stories.
          </p>
        </Reveal>

        {/* Mirrored Asymmetric Bento (Editorial Copy Left 7 + Sticky Portrait Right 5) */}
        <StaggerBento className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Left Editorial Strategy Manifesto (7 cols) */}
          <StaggerTile className="lg:col-span-7">
            <BentoSurface
              theme="creator"
              spotlightColor="rgba(255, 122, 69, 0.11)"
              className="flex h-full flex-col justify-between p-6 sm:p-8 lg:p-9"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    "Media Club President",
                    "Social Media Strategist",
                    "Storyteller & Scripter",
                  ].map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-[#FF7A45]/25 bg-[#FF7A45]/[0.08] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#FF9B6A]"
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                <p className="mt-6 text-base leading-relaxed text-zinc-200 sm:text-lg">
                  I&apos;m a social media marketing &amp; strategist at{" "}
                  <span className="font-semibold text-white">
                    NIAT Mangalore
                  </span>{" "}
                  and the{" "}
                  <span className="font-semibold text-white">
                    Media Club President
                  </span>{" "}
                  of our campus. I handle the official{" "}
                  <span className="font-semibold text-white">
                    NIAT Mangalore Media Page
                  </span>{" "}
                  and the{" "}
                  <span className="font-semibold text-white">
                    AWS Student Builder Group
                  </span>{" "}
                  campus page—turning events and student stories into high-reach
                  visual media.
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
              </div>

              {/* Focus Pill Cloud embedded cleanly */}
              <div className="mt-7 border-t border-white/[0.08] pt-6">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF9B6A]">
                  <Compass className="h-3.5 w-3.5" />
                  Core Focus &amp; Strategy Pillars
                </div>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {CREATOR_EXPLORING.map((item) => (
                    <motion.span
                      key={item}
                      whileHover={reduced ? undefined : { y: -2 }}
                      transition={{ duration: 0.2, ease: APPLE_EASE }}
                      className="rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-200 transition-colors hover:border-[#FF7A45]/40 hover:bg-[#FF7A45]/[0.08] hover:text-white"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>
            </BentoSurface>
          </StaggerTile>

          {/* Right Portrait & President Card (5 cols) */}
          <StaggerTile className="lg:col-span-5">
            <BentoSurface
              theme="creator"
              spotlightColor="rgba(255, 59, 127, 0.13)"
              className="flex h-full flex-col justify-between p-3.5"
            >
              <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[22px] bg-zinc-950">
                <Image
                  src="/images/vijay-portrait.jpg"
                  alt={SITE_CONFIG.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-all duration-700 group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070609] via-[#070609]/25 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF9B6A]">
                      CREATE // STRATEGIST
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-white">
                      {SITE_CONFIG.name}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/70 px-2.5 py-1 font-mono text-[10px] text-zinc-200 backdrop-blur-md">
                    <MapPin className="h-3 w-3 text-[#FF7A45]" />
                    Mangalore
                  </span>
                </div>
              </div>

              <div className="mt-3 rounded-[20px] border border-white/[0.08] bg-black/45 p-4">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF9B6A]">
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
            </BentoSurface>
          </StaggerTile>

          {/* Bottom Split: Pages & Campus Events (7 cols) + AI Video Making Workflow Spotlight (5 cols) */}
          <StaggerTile className="lg:col-span-7">
            <BentoSurface
              theme="creator"
              spotlightColor="rgba(255, 122, 69, 0.1)"
              className="h-full p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white">
                  <Users className="h-4 w-4 text-[#FF9B6A]" />
                  Pages &amp; Campus Events
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF9B6A]">
                  COMMUNITY IMPACT
                </span>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  {
                    index: "01",
                    title: "Managed Pages",
                    text: "Content & growth strategy for NIAT Mangalore Media and AWS Student Builder Group.",
                  },
                  {
                    index: "02",
                    title: "Campus Events",
                    text: "Cover & host hands-on events on content creation and communication in content creation.",
                  },
                  {
                    index: "03",
                    title: "Student Profiles",
                    text: "Guide students in building their personal content profiles and on-camera confidence.",
                  },
                ].map((item) => (
                  <div
                    key={item.index}
                    className="rounded-2xl border border-white/[0.07] bg-black/35 p-4"
                  >
                    <span className="font-mono text-[10px] font-semibold text-[#FF7A45]">
                      {item.index}
                    </span>
                    <h3 className="mt-1.5 text-sm font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </BentoSurface>
          </StaggerTile>

          <StaggerTile className="lg:col-span-5">
            <BentoSurface
              theme="creator"
              interactive
              role="button"
              tabIndex={0}
              onClick={() => {
                playSfx("click");
                document
                  .getElementById("creator-workflow")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  document
                    .getElementById("creator-workflow")
                    ?.scrollIntoView({ behavior: "smooth" });
                }
              }}
              spotlightColor="rgba(255, 59, 127, 0.14)"
              className="flex h-full flex-col justify-between bg-gradient-to-br from-[#1C111B] via-[#100B13] to-[#08070B] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white">
                    <Video className="h-4 w-4 text-[#FF3B7F]" />
                    AI Video Making Workflow
                  </span>
                  <BentoArrowBadge theme="creator" size="sm" />
                </div>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-zinc-300">
                  <li className="flex gap-2.5">
                    <span className="text-[#FF7A45]">→</span>
                    <span>
                      Building a complete AI video making &amp; editing pipeline
                      from script to final export
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="text-[#FF7A45]">→</span>
                    <span>
                      Combining storytelling, hook scripting &amp; thumbnail
                      design with AI-assisted rough cuts
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="text-[#FF7A45]">→</span>
                    <span>
                      Connecting Remotion &amp; automated captioning with
                      Premiere Pro / DaVinci Resolve polish
                    </span>
                  </li>
                </ul>
              </div>
              <p className="mt-5 font-mono text-[10px] uppercase tracking-widest text-[#FF9B6A]">
                Jump to 5-stage AI workflow →
              </p>
            </BentoSurface>
          </StaggerTile>
        </StaggerBento>
      </div>
    </section>
  );
}
