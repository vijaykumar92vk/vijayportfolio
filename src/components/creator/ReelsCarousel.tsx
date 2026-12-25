"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Instagram, Play, Smartphone } from "lucide-react";
import { SITE_CONFIG, VERTICAL_REELS } from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import { MovingBorderButton } from "@/components/ui/aceternity";
import {
  BentoArrowBadge,
  BentoSurface,
  Reveal,
} from "@/components/ui/motion";
import { cn } from "@/lib/utils";

/**
 * Kinetic Storyboard Bento Showcase for Instagram Reels:
 * Preserves button-direct Watch Reel UX (no fragile Instagram embed photos)
 * while adding a sleek animated vertical beat preview stage and varied bento rhythm.
 */
export function ReelsCarousel() {
  const { playSfx } = useWorld();
  const reduced = useReducedMotion();
  const [activeBeat, setActiveBeat] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setActiveBeat((prev) => (prev + 1) % 4);
    }, 1700);
    return () => window.clearInterval(id);
  }, [reduced]);

  const leadReel = VERTICAL_REELS[0];
  const secondaryReels = VERTICAL_REELS.slice(1);

  return (
    <section
      id="creator-reels"
      className="relative border-b border-white/[0.07] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-[#FF9B6A]">
              <Smartphone className="h-3.5 w-3.5" />
              04 {"//"} INSTAGRAM REELS ({SITE_CONFIG.instagramHandle})
            </span>
            <h2 className="mt-2.5 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Featured{" "}
              <span className="font-editorial font-normal italic text-[#FF9B6A]">
                Instagram Reels.
              </span>
            </h2>
          </div>

          <a
            href={SITE_CONFIG.socials.instagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs text-zinc-200 transition-colors hover:border-[#FF3B7F] hover:bg-[#FF3B7F] hover:text-white"
          >
            <Instagram className="h-3.5 w-3.5" />
            <span>{SITE_CONFIG.instagramHandle}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </Reveal>

        {/* Varied-Size Bento Reels Composition (6-Col Hero Storyboard Card + 6-Col Stacked Pair) */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Featured Lead Reel Bento Card */}
          {leadReel && (
            <Reveal className="lg:col-span-6">
              <BentoSurface
                theme="creator"
                spotlightColor="rgba(255, 59, 127, 0.16)"
                className="flex h-full flex-col justify-between bg-gradient-to-br from-[#201119] via-[#110C13] to-[#08070B] p-6 sm:p-7"
              >
                <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-12">
                  {/* Left: Procedural 9:16 Vertical Rhythm Visualizer */}
                  <div className="relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-white/[0.1] bg-[#070609] p-4 sm:col-span-5">
                    <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-zinc-400">
                      <span className="inline-flex items-center gap-1.5 text-[#FF9B6A]">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF3B7F]" />
                        9:16 CUT
                      </span>
                      <span>{leadReel.duration}</span>
                    </div>

                    {/* Animated Vertical Beat Stack */}
                    <div className="my-5 space-y-2">
                      {leadReel.beats.map((beat, bIdx) => {
                        const isLit = bIdx === activeBeat;
                        return (
                          <div
                            key={beat}
                            className={cn(
                              "flex items-center justify-between rounded-xl border px-3 py-2 font-mono text-[10px] transition-all duration-300",
                              isLit
                                ? "border-[#FF7A45]/55 bg-[#FF7A45]/15 text-white"
                                : "border-white/[0.06] bg-white/[0.02] text-zinc-500"
                            )}
                          >
                            <span>
                              0{bIdx + 1} · {beat}
                            </span>
                            <span
                              className={cn(
                                "h-1.5 w-1.5 rounded-full",
                                isLit ? "bg-[#FF7A45]" : "bg-white/15"
                              )}
                            />
                          </div>
                        );
                      })}
                    </div>

                    {/* Kinetic equalizer bar */}
                    <div className="flex h-6 items-end gap-1 pt-1">
                      {[40, 82, 56, 95, 68, 44, 88, 60, 74, 52].map((h, i) => (
                        <motion.span
                          key={i}
                          animate={
                            reduced
                              ? undefined
                              : { scaleY: [0.45, 1, 0.55, 0.9, 0.45] }
                          }
                          transition={{
                            duration: 1.4 + (i % 3) * 0.35,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          style={{
                            height: `${h}%`,
                            transformOrigin: "bottom",
                          }}
                          className="flex-1 rounded-t-sm bg-gradient-to-t from-[#FF3B7F] to-[#FF9B6A]"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Right: Details & Direct CTA */}
                  <div className="flex flex-col justify-between sm:col-span-7">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full border border-[#FF7A45]/35 bg-[#FF7A45]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#FF9B6A]">
                          01 {"//"} {leadReel.platform}
                        </span>
                        <span className="font-mono text-[10px] text-zinc-500">
                          {SITE_CONFIG.instagramHandle}
                        </span>
                      </div>

                      <h3 className="mt-4 text-2xl font-bold tracking-tight text-white">
                        {leadReel.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                        {leadReel.hook}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-white/[0.08] pt-5">
                      <a
                        href={leadReel.reelUrl || SITE_CONFIG.socials.instagram}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => playSfx("click")}
                        className="block w-full"
                      >
                        <MovingBorderButton
                          beamColor="#FF7A45"
                          className="w-full"
                          innerClassName="w-full justify-between px-5 py-3 text-xs font-semibold"
                        >
                          <span className="inline-flex items-center gap-2">
                            <Play className="h-3.5 w-3.5 fill-current text-[#FF9B6A]" />
                            <span>Watch Reel on Instagram</span>
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#FF9B6A]" />
                        </MovingBorderButton>
                      </a>
                    </div>
                  </div>
                </div>
              </BentoSurface>
            </Reveal>
          )}

          {/* Right Column: Reels #02 & #03 Stacked Horizontal Bento Cards */}
          <div className="flex flex-col gap-4 lg:col-span-6 lg:gap-5">
            {secondaryReels.map((reel, idx) => (
              <Reveal key={reel.id} delay={(idx + 1) * 0.08} className="flex-1">
                <a
                  href={reel.reelUrl || SITE_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playSfx("click")}
                  className="group block h-full rounded-[28px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A45]"
                >
                  <BentoSurface
                    theme="creator"
                    spotlightColor={
                      idx === 0
                        ? "rgba(255, 122, 69, 0.14)"
                        : "rgba(255, 59, 127, 0.14)"
                    }
                    className="flex h-full flex-col justify-between p-6"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full border border-[#FF3B7F]/35 bg-[#FF3B7F]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-rose-300">
                            0{idx + 2} {"//"} {reel.platform}
                          </span>
                          <span className="font-mono text-[10px] text-zinc-500">
                            {reel.duration} · {SITE_CONFIG.instagramHandle}
                          </span>
                        </div>
                        <BentoArrowBadge theme="creator" size="sm" />
                      </div>

                      <h3 className="mt-3.5 text-xl font-bold tracking-tight text-white transition-colors group-hover:text-[#FF9B6A]">
                        {reel.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                        {reel.hook}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {reel.beats.map((beat) => (
                          <span
                            key={beat}
                            className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                          >
                            {beat}
                          </span>
                        ))}
                      </div>

                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#FF9B6A]">
                        <Play className="h-3 w-3 fill-current" />
                        Watch Reel
                      </span>
                    </div>
                  </BentoSurface>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
