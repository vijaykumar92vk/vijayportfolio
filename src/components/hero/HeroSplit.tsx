"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Terminal,
  Clapperboard,
  Sparkles,
  Code2,
  Film,
} from "lucide-react";
import { useWorld } from "@/context/WorldContext";
import { SITE_CONFIG } from "@/data/portfolio";
import { KineticText } from "@/components/hero/KineticText";
import { AmbientCanvas } from "@/components/hero/AmbientCanvas";
import { Magnetic } from "@/components/ui/Magnetic";
import { cn } from "@/lib/utils";

export function HeroSplit() {
  const { mode, enterWorld, playSfx } = useWorld();
  const [hoverSide, setHoverSide] = useState<"dev" | "creator" | null>(null);

  const devFlex =
    hoverSide === "dev" ? 1.55 : hoverSide === "creator" ? 0.65 : 1;
  const creatorFlex =
    hoverSide === "creator" ? 1.55 : hoverSide === "dev" ? 0.65 : 1;

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#050505] pt-20"
    >
      {/* Interactive particle & mesh ambient canvas */}
      <AmbientCanvas hoverSide={hoverSide} activeMode={mode} />

      {/* Top micro status strip */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[#CCFF00]" />
          <span>TWO WORLDS // ONE SITE</span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px] text-zinc-400">
          <span className="hidden sm:inline">{SITE_CONFIG.availability}</span>
          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-zinc-300">
            Hover to Expand · Click to Enter
          </span>
        </div>
      </div>

      {/* Main Interactive Split Stage */}
      <div className="relative z-10 flex flex-1 flex-col md:flex-row">
        {/* LEFT WORLD: BUILD (Developer World) */}
        <motion.div
          onMouseEnter={() => {
            setHoverSide("dev");
            playSfx("hover");
          }}
          onMouseLeave={() => setHoverSide(null)}
          onClick={() => enterWorld("dev")}
          animate={{ flexGrow: devFlex }}
          transition={{ type: "spring", stiffness: 180, damping: 26 }}
          data-cursor="project"
          data-cursor-text="BUILD"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              enterWorld("dev");
            }
          }}
          className={cn(
            "group relative flex min-h-[44svh] flex-1 basis-0 cursor-pointer flex-col justify-between overflow-hidden border-b border-white/10 bg-[#050505]/90 p-6 transition-colors duration-500 sm:p-10 md:min-h-0 md:border-b-0 md:border-r lg:p-14",
            mode === "dev" && "ring-1 ring-inset ring-[#CCFF00]/20"
          )}
        >
          {/* Dev architectural grid & glow */}
          <div className="bg-dev-grid pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-[#CCFF00]/12 blur-[120px] transition-all duration-700 group-hover:scale-125 group-hover:bg-[#CCFF00]/20" />
          <div className="pointer-events-none absolute bottom-10 right-10 h-56 w-56 rounded-full bg-[#00E5FF]/10 blur-[110px]" />

          {/* Top badge */}
          <div className="relative z-10 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#CCFF00]/35 bg-[#CCFF00]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#CCFF00]">
              <Terminal className="h-3.5 w-3.5" />
              01 // DEVELOPER WORLD
            </span>
            {mode === "dev" && (
              <span className="rounded-full bg-[#CCFF00] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-black">
                ACTIVE
              </span>
            )}
          </div>

          {/* Center headline & code detail */}
          <div className="relative z-10 my-8 max-w-xl">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.24em] text-[#00E5FF]">
              &lt;FullStack · CreativeTech · Systems /&gt;
            </p>
            <h1 className="font-sans text-6xl font-bold leading-[0.92] tracking-tighter text-white sm:text-7xl lg:text-8xl">
              <KineticText text="BUILD" delay={0.12} />
              <span className="text-[#CCFF00]">.</span>
            </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-zinc-400 transition-colors duration-300 group-hover:text-zinc-200 sm:text-base">
              Engineering resilient Next.js architectures, 60fps interactive
              labs, WebGL toys, and developer tooling with obsessive craft.
            </p>

            {/* Terminal snippet card */}
            <div className="mt-6 hidden max-w-md rounded-xl border border-white/10 bg-black/70 p-3.5 font-mono text-xs text-zinc-300 backdrop-blur-md transition-all duration-300 group-hover:border-[#CCFF00]/40 sm:block">
              <div className="mb-2 flex items-center gap-1.5 text-[10px] text-zinc-500">
                <span className="h-2 w-2 rounded-full bg-zinc-700" />
                <span className="h-2 w-2 rounded-full bg-zinc-700" />
                <span className="h-2 w-2 rounded-full bg-[#CCFF00]" />
                <span className="ml-2">vijay.config.ts</span>
              </div>
              <code>
                <span className="text-[#00E5FF]">const</span> stack = [
                <span className="text-[#CCFF00]">&apos;Next.js&apos;</span>,{" "}
                <span className="text-[#CCFF00]">&apos;TypeScript&apos;</span>,{" "}
                <span className="text-[#CCFF00]">&apos;GSAP&apos;</span>,{" "}
                <span className="text-[#CCFF00]">&apos;WebGL&apos;</span>];
              </code>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="relative z-10 flex items-center justify-between gap-4">
            <Magnetic strength={0.18}>
              <span className="inline-flex items-center gap-2 rounded-xl border border-[#CCFF00]/40 bg-[#CCFF00]/10 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#CCFF00] transition-all duration-300 group-hover:bg-[#CCFF00] group-hover:text-black group-hover:shadow-dev-glow">
                <Code2 className="h-4 w-4" />
                Enter Build World
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Magnetic>
            <span className="hidden font-mono text-[11px] text-zinc-500 lg:inline">
              5 Projects · Live Lab · GitHub
            </span>
          </div>
        </motion.div>

        {/* CENTER FLOATING IDENTITY BADGE */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-30 hidden -translate-x-1/2 -translate-y-1/2 md:flex">
          <motion.div
            animate={{
              rotate: hoverSide === "dev" ? -12 : hoverSide === "creator" ? 12 : 0,
              scale: hoverSide ? 1.08 : 1,
            }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-[#08080B]/95 shadow-[0_0_40px_rgba(0,0,0,0.9)] backdrop-blur-xl"
          >
            <Sparkles
              className={cn(
                "h-5 w-5 transition-colors duration-300",
                hoverSide === "dev"
                  ? "text-[#CCFF00]"
                  : hoverSide === "creator"
                  ? "text-[#FF2E88]"
                  : "text-white"
              )}
            />
          </motion.div>
        </div>

        {/* RIGHT WORLD: CREATE (Creator / Motion World) */}
        <motion.div
          onMouseEnter={() => {
            setHoverSide("creator");
            playSfx("hover");
          }}
          onMouseLeave={() => setHoverSide(null)}
          onClick={() => enterWorld("creator")}
          animate={{ flexGrow: creatorFlex }}
          transition={{ type: "spring", stiffness: 180, damping: 26 }}
          data-cursor="video"
          data-cursor-text="CREATE"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              enterWorld("creator");
            }
          }}
          className={cn(
            "group relative flex min-h-[44svh] flex-1 basis-0 cursor-pointer flex-col justify-between overflow-hidden bg-[#0A0A0A]/90 p-6 transition-colors duration-500 sm:p-10 md:min-h-0 lg:p-14",
            mode === "creator" && "ring-1 ring-inset ring-[#FF2E88]/25"
          )}
        >
          {/* Creator cinema glow & subtle viewfinder corners */}
          <div className="bg-creator-mesh pointer-events-none absolute inset-0 opacity-85 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="pointer-events-none absolute -right-24 top-1/4 h-80 w-80 rounded-full bg-[#FF2E88]/16 blur-[130px] transition-all duration-700 group-hover:scale-125 group-hover:bg-[#FF2E88]/26" />
          <div className="pointer-events-none absolute bottom-10 left-10 h-60 w-60 rounded-full bg-[#FF6B35]/14 blur-[110px]" />

          {/* Subtle cinema frame corner marks */}
          <div className="pointer-events-none absolute inset-5 opacity-25 transition-opacity duration-500 group-hover:opacity-55">
            <span className="absolute left-0 top-0 h-4 w-4 border-l-2 border-t-2 border-[#FF2E88]" />
            <span className="absolute right-0 top-0 h-4 w-4 border-r-2 border-t-2 border-[#FF6B35]" />
            <span className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-[#FF6B35]" />
            <span className="absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-[#FF2E88]" />
          </div>

          {/* Top badge */}
          <div className="relative z-10 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF2E88]/40 bg-[#FF2E88]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF2E88]">
              <Clapperboard className="h-3.5 w-3.5" />
              02 // CREATOR WORLD
            </span>
            <div className="flex items-center gap-2">
              <span className="hidden items-center gap-1.5 font-mono text-[10px] tracking-widest text-zinc-400 sm:inline-flex">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF2E88]" />
                REC 4K 60FPS
              </span>
              {mode === "creator" && (
                <span className="rounded-full bg-gradient-to-r from-[#FF2E88] to-[#FF6B35] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                  ACTIVE
                </span>
              )}
            </div>
          </div>

          {/* Center headline & cinema reel preview pill */}
          <div className="relative z-10 my-8 max-w-xl">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.24em] text-[#FF6B35]">
              SHOWREELS · YOUTUBE · MOTION · THUMBNAILS
            </p>
            <h2 className="font-display text-7xl leading-[0.86] tracking-wider text-white sm:text-8xl lg:text-[6.8rem]">
              <KineticText text="CREATE" delay={0.22} />
              <span className="bg-gradient-to-r from-[#FF2E88] to-[#FF6B35] bg-clip-text text-transparent">
                .
              </span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-zinc-400 transition-colors duration-300 group-hover:text-zinc-200 sm:text-base">
              Directing high-retention YouTube narratives, kinetic showreels,
              viral thumbnail packaging, and vertical brand reels that stop the
              scroll.
            </p>

            {/* Cinema timecode preview card */}
            <div className="mt-6 hidden max-w-md items-center justify-between rounded-xl border border-white/10 bg-black/70 px-4 py-3 backdrop-blur-md transition-all duration-300 group-hover:border-[#FF2E88]/45 sm:flex">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#FF2E88] to-[#FF6B35] text-white">
                  <Film className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">
                    2026 Motion Showreel
                  </p>
                  <p className="font-mono text-[10px] text-zinc-400">
                    4.8M+ Views · 13.2% Peak CTR
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-[#FF6B35]">
                00:48:24
              </span>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="relative z-10 flex items-center justify-between gap-4">
            <Magnetic strength={0.18}>
              <span className="inline-flex items-center gap-2 rounded-xl border border-[#FF2E88]/45 bg-[#FF2E88]/12 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#FF2E88] transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-[#FF2E88] group-hover:to-[#FF6B35] group-hover:text-white group-hover:shadow-creator-glow">
                <Film className="h-4 w-4" />
                Enter Create World
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Magnetic>
            <span className="hidden font-mono text-[11px] text-zinc-500 lg:inline">
              Showreel · A/B Slider · Reels
            </span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator bar */}
      <div className="relative z-20 flex items-center justify-center border-t border-white/10 bg-black/60 py-3 backdrop-blur-md">
        <button
          type="button"
          onClick={() => {
            playSfx("click");
            document
              .getElementById("world-stage")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-400 transition-colors hover:text-white"
        >
          <span>
            Explore Active World ({mode === "dev" ? "BUILD" : "CREATE"})
          </span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
