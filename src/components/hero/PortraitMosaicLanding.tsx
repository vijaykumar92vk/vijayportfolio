"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Terminal,
  Film,
  ArrowLeft,
  ArrowRight,
  Command,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useWorld } from "@/context/WorldContext";
import { SITE_CONFIG } from "@/data/portfolio";
import { MosaicPortraitCanvas } from "@/components/hero/MosaicPortraitCanvas";
import { Magnetic } from "@/components/ui/Magnetic";

export function PortraitMosaicLanding() {
  const router = useRouter();
  const {
    preloaderDone,
    setMode,
    setCommandOpen,
    soundEnabled,
    toggleSound,
    playSfx,
  } = useWorld();

  const [liveTime, setLiveTime] = useState("--:--");
  const [hoverRealm, setHoverRealm] = useState<"dev" | "creator" | null>(null);
  const [warping, setWarping] = useState(false);

  // Live IST clock for the top editorial bar
  useEffect(() => {
    const update = () => {
      try {
        const str = new Intl.DateTimeFormat("en-IN", {
          timeZone: SITE_CONFIG.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setLiveTime(str);
      } catch {
        setLiveTime("IST");
      }
    };
    update();
    const id = window.setInterval(update, 15000);
    return () => window.clearInterval(id);
  }, []);

  const handleNavigateWorld = (target: "dev" | "creator") => {
    if (warping) return;
    setWarping(true);
    setMode(target);
    playSfx(target === "dev" ? "switchDev" : "switchCreator");
    window.setTimeout(() => {
      router.push(target === "dev" ? "/dev" : "/create");
    }, 380);
  };

  return (
    <main className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#050505] text-white">
      {/* Full-bleed 3D Mosaic Portrait Canvas */}
      <MosaicPortraitCanvas
        ready={preloaderDone}
        warpActive={warping}
        hoverRealm={hoverRealm}
      />

      {/* Subtle top & bottom dark edge vignettes so header, Name & Sigma Welcome read effortlessly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-[#050505]/85 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[44%] bg-gradient-to-t from-[#050505] via-[#050505]/82 to-transparent"
      />

      {/* Delicate Handwritten White Calligraphic Signature Stroke sweeping across portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6"
      >
        <svg
          viewBox="0 0 1100 320"
          className="w-full max-w-5xl -translate-y-12 overflow-visible opacity-70 sm:-translate-y-14"
          fill="none"
        >
          <motion.path
            d="M 70 250 C 170 192, 232 88, 278 44 C 266 135, 255 210, 252 246 C 315 162, 378 86, 442 64 C 415 130, 396 175, 424 180 C 460 186, 512 106, 548 118 C 566 125, 558 176, 594 176 C 632 176, 668 110, 712 114 C 745 117, 738 178, 774 172 C 818 164, 868 92, 916 86 C 958 80, 962 128, 1030 106"
            stroke="rgba(255, 255, 255, 0.7)"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray="1"
            initial={{ strokeDashoffset: 1, opacity: 0 }}
            animate={
              preloaderDone
                ? { strokeDashoffset: 0, opacity: 1 }
                : { strokeDashoffset: 1, opacity: 0 }
            }
            transition={{
              strokeDashoffset: {
                duration: 2.1,
                delay: 1.25,
                ease: [0.22, 1, 0.36, 1],
              },
              opacity: { duration: 0.4, delay: 1.25 },
            }}
          />
        </svg>
      </div>

      {/* Minimal Reference-Style Top Bar */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={preloaderDone ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative z-30 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-5 py-5 sm:px-8"
      >
        {/* Top-left monochrome monogram */}
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-black/50 font-mono text-xs font-bold tracking-tight text-white">
            {SITE_CONFIG.monogram}
          </span>
        </div>

        {/* Center editorial columns matching reference video */}
        <div className="hidden items-center gap-12 text-[11px] leading-snug md:flex lg:gap-20">
          <div>
            <p className="text-zinc-500">Currently</p>
            <p className="text-zinc-200">
              Full-Stack Engineer &amp; Motion Creator
            </p>
          </div>
          <div>
            <p className="text-zinc-500">Based in</p>
            <p className="font-mono text-zinc-200 tabular-nums">
              {SITE_CONFIG.location} ({liveTime} {SITE_CONFIG.timezoneLabel})
            </p>
          </div>
          <div>
            <p className="text-zinc-500">Worlds</p>
            <p className="font-mono text-zinc-200">Build · Create</p>
          </div>
        </div>

        {/* Right subtle utility controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? "Mute UI audio" : "Enable UI audio"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-zinc-400 transition-colors hover:border-white/40 hover:text-white"
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-white" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              playSfx("paletteOpen");
              setCommandOpen(true);
            }}
            aria-label="Open Command Palette"
            className="flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3 font-mono text-[11px] text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
          >
            <Command className="h-3 w-3" />
            <span>K</span>
          </button>
        </div>
      </motion.header>

      {/* MIDDLE STAGE: Left BUILD Button | Center Portrait Space | Right CREATE Button */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 items-center justify-between px-5 sm:px-8 lg:px-14">
        {/* LEFT SIDE OF IMAGE: BUILD BUTTON (Desktop / Tablet) */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={preloaderDone ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
          transition={{ duration: 0.7, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:flex md:flex-col md:items-start"
        >
          <span className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.26em] text-zinc-500">
            01 // CODING PART
          </span>
          <Magnetic strength={0.2}>
            <button
              type="button"
              data-cursor-zone="code"
              onMouseEnter={() => {
                setHoverRealm("dev");
                playSfx("hover");
              }}
              onMouseLeave={() => setHoverRealm(null)}
              onClick={() => handleNavigateWorld("dev")}
              className="group flex items-center gap-3 rounded-full border border-white/25 bg-[#050505]/85 px-6 py-3.5 font-mono text-xs text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
              <Terminal className="h-4 w-4" />
              <span className="text-sm font-semibold tracking-[0.18em]">
                BUILD
              </span>
            </button>
          </Magnetic>
          <span className="mt-2.5 font-mono text-[10px] tracking-wider text-zinc-500">
            Projects · Code Lab · GitHub
          </span>
        </motion.div>

        {/* Center spacer preserving unobstructed portrait stage */}
        <div className="pointer-events-none flex-1" />

        {/* RIGHT SIDE OF IMAGE: CREATE BUTTON (Desktop / Tablet) */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={preloaderDone ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
          transition={{ duration: 0.7, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:flex md:flex-col md:items-end"
        >
          <span className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.26em] text-zinc-500">
            02 // CONTENT PART
          </span>
          <Magnetic strength={0.2}>
            <button
              type="button"
              data-cursor-zone="content"
              onMouseEnter={() => {
                setHoverRealm("creator");
                playSfx("hover");
              }}
              onMouseLeave={() => setHoverRealm(null)}
              onClick={() => handleNavigateWorld("creator")}
              className="group flex items-center gap-3 rounded-full border border-white/25 bg-[#050505]/85 px-6 py-3.5 font-mono text-xs text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
            >
              <span className="text-sm font-semibold tracking-[0.18em]">
                CREATE
              </span>
              <Film className="h-4 w-4" />
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </Magnetic>
          <span className="mt-2.5 font-mono text-[10px] tracking-wider text-zinc-500">
            Showreel · Thumbnails · Reels
          </span>
        </motion.div>
      </div>

      {/* BOTTOM STAGE (BELOW THE IMAGE): Mobile Side Buttons + Name + Sigma Terminal Welcome */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-col items-center px-5 pb-6 text-center sm:px-8 sm:pb-8">
        {/* Mobile-only side-by-side BUILD / CREATE buttons directly below portrait */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={preloaderDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="mb-5 flex w-full max-w-sm items-center justify-center gap-3 md:hidden"
        >
          <button
            type="button"
            data-cursor-zone="code"
            onClick={() => handleNavigateWorld("dev")}
            className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/25 bg-black/80 px-4 py-3 font-mono text-xs font-semibold tracking-[0.16em] text-white backdrop-blur-md active:bg-white active:text-black"
          >
            <Terminal className="h-3.5 w-3.5" />
            BUILD
          </button>
          <button
            type="button"
            data-cursor-zone="content"
            onClick={() => handleNavigateWorld("creator")}
            className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/25 bg-black/80 px-4 py-3 font-mono text-xs font-semibold tracking-[0.16em] text-white backdrop-blur-md active:bg-white active:text-black"
          >
            <Film className="h-3.5 w-3.5" />
            CREATE
          </button>
        </motion.div>

        {/* Monumental Editorial Name BELOW the Portrait */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={preloaderDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="select-none font-editorial italic font-normal leading-[0.86] tracking-[-0.03em] text-white"
          style={{ fontSize: "clamp(3.4rem, 11.5vw, 9.8rem)" }}
        >
          {SITE_CONFIG.name}
        </motion.h1>

        {/* Welcoming Sigma Message in Terminal Font Style BELOW the Name */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={preloaderDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.75, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-2xl font-mono"
        >
          <div className="mb-1.5 inline-flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.24em] text-zinc-400">
            <span className="text-white">&gt;</span>
            <span>VIJAY_KUMAR.SYS // WELCOME</span>
            <motion.span
              animate={{ opacity: [1, 1, 0, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="inline-block h-3 w-1.5 bg-white"
            />
          </div>
          <p className="text-xs leading-relaxed text-zinc-300 sm:text-[13px]">
            Built in silence. Executed without compromise.
            <span className="hidden sm:inline"> — </span>
            <br className="sm:hidden" />
            Select <span className="text-white">BUILD</span> on the left for
            code &amp; systems, or <span className="text-white">CREATE</span> on
            the right for motion &amp; content.
          </p>
        </motion.div>
      </div>
    </main>
  );
}
