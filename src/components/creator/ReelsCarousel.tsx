"use client";

import React from "react";
import { ArrowUpRight, Instagram, Play, Smartphone } from "lucide-react";
import { SITE_CONFIG, VERTICAL_REELS } from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import { MovingBorderButton, SpotlightCard } from "@/components/ui/aceternity";

/**
 * Clean Build-matched Instagram Reels deck with direct Watch Reel buttons
 * (no Instagram photo/embed thumbnails).
 */
export function ReelsCarousel() {
  const { playSfx } = useWorld();

  return (
    <section
      id="creator-reels"
      className="relative border-b border-white/[0.07] bg-[#060608] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">
              <Smartphone className="h-3.5 w-3.5 text-[#38BDF8]" />
              04 {"//"} INSTAGRAM REELS ({SITE_CONFIG.instagramHandle})
            </span>
            <h2 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Featured{" "}
              <span className="text-[#38BDF8]">Instagram Reels.</span>
            </h2>
          </div>

          <a
            href={SITE_CONFIG.socials.instagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-xs text-zinc-200 transition-colors hover:border-white hover:bg-white hover:text-black"
          >
            <Instagram className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span>{SITE_CONFIG.instagramHandle}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* 3-Column Button-Only Reel Watch Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VERTICAL_REELS.map((reel, idx) => (
            <SpotlightCard
              key={reel.id}
              spotlightColor="rgba(56, 189, 248, 0.14)"
              className="flex flex-col justify-between bg-[#090A0D] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#38BDF8]">
                    0{idx + 1} {"//"} {reel.platform}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    {SITE_CONFIG.instagramHandle}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold tracking-tight text-white">
                  {reel.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {reel.hook}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {reel.beats.map((beat) => (
                    <span
                      key={beat}
                      className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                    >
                      {beat}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 border-t border-white/[0.07] pt-5">
                <a
                  href={reel.reelUrl || SITE_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playSfx("click")}
                  className="block w-full"
                >
                  <MovingBorderButton
                    beamColor="#38BDF8"
                    className="w-full"
                    innerClassName="w-full justify-between px-5 py-3 text-xs"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Play className="h-3.5 w-3.5 fill-current text-[#38BDF8]" />
                      <span>Watch Reel on Instagram</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8]" />
                  </MovingBorderButton>
                </a>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
