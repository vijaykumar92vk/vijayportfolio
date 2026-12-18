"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  Clapperboard,
  FileText,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  X,
} from "lucide-react";
import { SHOWREEL_CHAPTERS, SITE_CONFIG } from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import {
  FlipWords,
  MovingBorderButton,
  Spotlight,
  SpotlightCard,
} from "@/components/ui/aceternity";
import { cn } from "@/lib/utils";

const TOTAL_SECONDS = 48;
const REEL_FRAMES = [
  "/images/thumb-doc-final.jpg",
  "/images/thumb-setup-final.jpg",
  "/images/thumb-motion-final.jpg",
  "/images/thumb-setup-final.jpg",
];

function formatTime(sec: number) {
  const s = Math.floor(sec);
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

export function CreateHeroSection() {
  const { setResumeOpen, playSfx } = useWorld();
  const [playing, setPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  const roles = [
    "Social Media Strategist",
    "Media Club President",
    "Storyteller & Scripter",
    "AI Video Workflow Builder",
  ];

  useEffect(() => {
    if (!playing) return;
    const interval = window.setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + 0.1;
        return next >= TOTAL_SECONDS ? 0 : next;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [playing]);

  const chapterIndex = Math.min(
    SHOWREEL_CHAPTERS.length - 1,
    Math.floor(currentTime / 12)
  );
  const activeChapter = SHOWREEL_CHAPTERS[chapterIndex];
  const progressPct = (currentTime / TOTAL_SECONDS) * 100;

  const renderStudioStage = (isModal: boolean) => (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#06070A]",
        isModal ? "aspect-video w-full max-w-6xl shadow-2xl" : "aspect-[16/10] w-full"
      )}
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={chapterIndex}
          src={REEL_FRAMES[chapterIndex]}
          alt={activeChapter.label}
          initial={{ opacity: 0.25, scale: 1.07 }}
          animate={{ opacity: 0.82, scale: playing ? 1.0 : 1.04 }}
          exit={{ opacity: 0.2, scale: 1.02 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover"
        />
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/35 to-[#060608]/65" />

      {/* Top HUD */}
      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-4 py-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[#38BDF8] backdrop-blur-md">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#38BDF8]" />
          CREATOR REEL // 2026
        </span>

        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] text-zinc-300 tabular-nums">
            {formatTime(currentTime)} / {formatTime(TOTAL_SECONDS)}
          </span>
          {isModal && (
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              aria-label="Close fullscreen showreel"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white hover:bg-white hover:text-black"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Center Overlay */}
      <button
        type="button"
        onClick={() => {
          playSfx("click");
          setPlaying((p) => !p);
        }}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center p-5 text-center focus:outline-none"
      >
        <motion.div
          key={activeChapter.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-lg"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#38BDF8]">
            {activeChapter.label}
          </p>
          <h3 className="mt-2 font-sans text-xl font-bold tracking-tight text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] sm:text-2xl">
            {activeChapter.scene}
          </h3>
        </motion.div>

        {!playing && (
          <span className="mt-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-black/75 text-white backdrop-blur-md">
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </span>
        )}
      </button>

      {/* Bottom Controls */}
      <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/95 via-black/75 to-transparent px-4 pb-3 pt-7">
        <div
          role="slider"
          aria-label="Showreel timeline"
          aria-valuemin={0}
          aria-valuemax={TOTAL_SECONDS}
          aria-valuenow={Math.round(currentTime)}
          tabIndex={0}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            setCurrentTime(ratio * TOTAL_SECONDS);
          }}
          className="mb-2.5 h-1.5 w-full cursor-pointer overflow-hidden rounded-full bg-white/15"
        >
          <div
            style={{ width: `${progressPct}%` }}
            className="h-full rounded-full bg-[#38BDF8]"
          />
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                playSfx("click");
                setPlaying((p) => !p);
              }}
              aria-label={playing ? "Pause showreel" : "Play showreel"}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] text-white transition-colors hover:bg-white hover:text-black"
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />}
            </button>
            <button
              type="button"
              onClick={() => {
                playSfx("click");
                setCurrentTime(0);
              }}
              aria-label="Restart showreel"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] text-zinc-300 transition-colors hover:bg-white/15 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          {!isModal && (
            <button
              type="button"
              onClick={() => {
                playSfx("click");
                setFullscreen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-2.5 py-1 font-mono text-[10px] text-zinc-200 transition-colors hover:border-[#38BDF8]/60 hover:text-white"
            >
              <Maximize2 className="h-3 w-3 text-[#38BDF8]" />
              <span>Expand Stage</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="creator-hero"
      data-cursor-zone="content"
      className="relative flex min-h-[94svh] items-center overflow-hidden border-b border-white/[0.07] bg-[#060608] pb-16 pt-28 sm:pt-32"
    >
      {/* Aceternity Diagonal Studio Spotlight Beam */}
      <Spotlight className="-top-32 left-0 md:-top-20 md:left-48" fill="#E4E4E7" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Editorial Identity Column */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-7"
          >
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
                NIAT Mangalore · Media Club President &amp; Strategist
              </span>
            </div>

            <h1 className="font-sans text-5xl font-bold leading-[0.94] tracking-[-0.04em] text-white sm:text-7xl lg:text-[5.25rem]">
              VIJAY
              <br />
              <span className="bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
                KUMAR G
              </span>
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-lg font-medium text-zinc-200 sm:text-2xl">
              <span className="font-mono text-sm text-[#38BDF8]">{"//"}</span>
              <FlipWords words={roles} className="text-white" />
            </div>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Social media marketing &amp; strategist at NIAT Mangalore, Media
              Club President, and creator handling the NIAT Mangalore media
              page &amp; AWS Student Builder Group—focused on storytelling,
              scripting, thumbnails, student content profiles, and AI video
              editing workflows.
            </p>

            {/* Editorial Stats Strip */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-white/[0.08] py-5 sm:flex sm:flex-wrap sm:items-center sm:gap-10">
              <div>
                <div className="font-sans text-2xl font-bold tracking-tight text-white sm:text-4xl">
                  1.5L+
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 sm:tracking-[0.18em]">
                  7-Day Media Reach
                </div>
              </div>
              <div className="hidden h-9 w-px bg-white/[0.08] sm:block" />
              <div>
                <div className="font-sans text-2xl font-bold tracking-tight text-white sm:text-4xl">
                  1,782
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 sm:tracking-[0.18em]">
                  YouTube Watch Hours
                </div>
              </div>
              <div className="hidden h-9 w-px bg-white/[0.08] sm:block" />
              <div>
                <div className="font-sans text-2xl font-bold tracking-tight text-white sm:text-4xl">
                  03
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 sm:tracking-[0.18em]">
                  Creator &amp; Strategy Awards
                </div>
              </div>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MovingBorderButton
                beamColor="#38BDF8"
                onClick={() => {
                  playSfx("click");
                  document
                    .getElementById("creator-videos")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                innerClassName="px-6 py-3 text-xs"
              >
                <span>Explore Videos &amp; Reels</span>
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

          {/* Right Studio Reel Stage matching DevRobotStage card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-5"
          >
            <SpotlightCard
              spotlightColor="rgba(56, 189, 248, 0.14)"
              className="p-3.5"
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                  <Clapperboard className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>Studio Showreel Stage</span>
                </div>
                <span className="font-mono text-[10px] text-zinc-500">
                  {SITE_CONFIG.instagramHandle}
                </span>
              </div>

              {renderStudioStage(false)}

              {/* Quick 4-Chapter Selector */}
              <div className="mt-3 grid grid-cols-2 gap-2">
                {SHOWREEL_CHAPTERS.map((chap, idx) => {
                  const active = idx === chapterIndex;
                  return (
                    <button
                      key={chap.label}
                      type="button"
                      onClick={() => {
                        playSfx("click");
                        setCurrentTime(chap.time);
                        setPlaying(true);
                      }}
                      className={cn(
                        "rounded-xl border px-3 py-2 text-left transition-colors",
                        active
                          ? "border-[#38BDF8]/45 bg-[#38BDF8]/10 text-white"
                          : "border-white/[0.06] bg-white/[0.02] text-zinc-400 hover:border-white/15 hover:text-zinc-200"
                      )}
                    >
                      <p
                        className={cn(
                          "truncate font-mono text-[9px] uppercase tracking-wider",
                          active ? "text-[#38BDF8]" : "text-zinc-500"
                        )}
                      >
                        {chap.label}
                      </p>
                      <p className="mt-0.5 truncate text-[11px]">{chap.scene}</p>
                    </button>
                  );
                })}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>

      {/* Cinema Fullscreen Modal */}
      <AnimatePresence>
        {fullscreen && (
          <motion.div
            key="create-cinema-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreen(false)}
            className="fixed inset-0 z-[92] flex items-center justify-center bg-black/92 p-4 backdrop-blur-xl sm:p-8"
          >
            <div onClick={(e) => e.stopPropagation()} className="w-full max-w-6xl">
              {renderStudioStage(true)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
