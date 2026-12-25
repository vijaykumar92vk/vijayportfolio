"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Clapperboard,
  FileText,
  Instagram,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Terminal,
  Trophy,
  X,
  Youtube,
} from "lucide-react";
import { SHOWREEL_CHAPTERS, SITE_CONFIG } from "@/data/portfolio";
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
  StaggerBento,
  StaggerTile,
} from "@/components/ui/motion";
import { cn } from "@/lib/utils";

const TOTAL_SECONDS = 48;
const REEL_FRAMES = [
  "/images/thumb-doc-final.jpg",
  "/images/thumb-setup-final.jpg",
  "/images/thumb-motion-final.jpg",
  "/images/thumb-rog-final.jpg",
];

function formatTime(sec: number) {
  const s = Math.floor(sec);
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

export function CreateHeroSection() {
  const router = useRouter();
  const reduced = useReducedMotion();
  const { setResumeOpen, setMode, playSfx } = useWorld();
  const [playing, setPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  // Pause auto-advancing showreel when user prefers reduced motion
  useEffect(() => {
    if (reduced) {
      setPlaying(false);
    }
  }, [reduced]);

  useEffect(() => {
    if (!fullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [fullscreen]);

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

  const scrollTo = (id: string) => {
    playSfx("click");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const renderStudioStage = (isModal: boolean) => (
    <div
      className={cn(
        "relative overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#08060A]",
        isModal
          ? "aspect-video w-full max-w-6xl shadow-2xl"
          : "aspect-[16/10] w-full"
      )}
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={chapterIndex}
          src={REEL_FRAMES[chapterIndex]}
          alt={activeChapter.label}
          initial={reduced ? { opacity: 0.4 } : { opacity: 0.25, scale: 1.07 }}
          animate={
            reduced
              ? { opacity: 0.85 }
              : { opacity: 0.85, scale: playing ? 1.0 : 1.04 }
          }
          exit={reduced ? { opacity: 0.3 } : { opacity: 0.2, scale: 1.02 }}
          transition={{ duration: reduced ? 0.2 : 0.85, ease: APPLE_EASE }}
          className="h-full w-full object-cover"
        />
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070609] via-[#070609]/35 to-[#070609]/65" />

      {/* Top Cinema HUD */}
      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-4 py-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF7A45]/35 bg-black/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[#FF9B6A] backdrop-blur-md">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF3B7F]" />
          CREATOR REEL // 2026
        </span>

        <div className="flex items-center gap-2">
          <span className="rounded-full border border-white/10 bg-black/60 px-2.5 py-0.5 font-mono text-[10px] text-zinc-200 tabular-nums backdrop-blur-md">
            {formatTime(currentTime)} / {formatTime(TOTAL_SECONDS)}
          </span>
          {isModal && (
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              aria-label="Close fullscreen showreel"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white hover:bg-white hover:text-black"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Center Play/Pause Overlay */}
      <button
        type="button"
        onClick={() => {
          playSfx("click");
          setPlaying((p) => !p);
        }}
        aria-label={playing ? "Pause showreel preview" : "Play showreel preview"}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center p-5 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF7A45]"
      >
        <motion.div
          key={activeChapter.label}
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: APPLE_EASE }}
          className="max-w-lg"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#FF9B6A]">
            {activeChapter.label}
          </p>
          <h3 className="mt-2 font-sans text-xl font-bold tracking-tight text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.92)] sm:text-2xl">
            {activeChapter.scene}
          </h3>
        </motion.div>

        {!playing && (
          <span className="mt-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#FF7A45]/50 bg-black/75 text-[#FF9B6A] shadow-lg backdrop-blur-md">
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </span>
        )}
      </button>

      {/* Bottom Scrubber & Controls */}
      <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/95 via-black/75 to-transparent px-4 pb-3 pt-7">
        <div
          role="slider"
          aria-label="Showreel timeline"
          aria-valuemin={0}
          aria-valuemax={TOTAL_SECONDS}
          aria-valuenow={Math.round(currentTime)}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight")
              setCurrentTime((t) => Math.min(TOTAL_SECONDS, t + 4));
            if (e.key === "ArrowLeft")
              setCurrentTime((t) => Math.max(0, t - 4));
          }}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = Math.max(
              0,
              Math.min(1, (e.clientX - rect.left) / rect.width)
            );
            setCurrentTime(ratio * TOTAL_SECONDS);
          }}
          className="mb-2.5 h-1.5 w-full cursor-pointer overflow-hidden rounded-full bg-white/15"
        >
          <div
            style={{ width: `${progressPct}%` }}
            className="h-full rounded-full bg-gradient-to-r from-[#FF7A45] to-[#FF3B7F]"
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
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/12 bg-white/[0.07] text-white transition-colors hover:bg-[#FF7A45] hover:text-black"
            >
              {playing ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                playSfx("click");
                setCurrentTime(0);
              }}
              aria-label="Restart showreel"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/12 bg-white/[0.07] text-zinc-300 transition-colors hover:bg-white/15 hover:text-white"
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
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-1 font-mono text-[10px] text-zinc-200 transition-colors hover:border-[#FF7A45]/60 hover:text-white"
            >
              <Maximize2 className="h-3 w-3 text-[#FF9B6A]" />
              <span>Cinema Stage</span>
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
      className="relative overflow-hidden border-b border-white/[0.07] pb-16 pt-24 sm:pb-20 sm:pt-28"
    >
      {/* Warm Editorial Studio Spotlight & Ambient Orbs */}
      <Spotlight
        className="-top-32 left-0 md:-top-20 md:left-48"
        fill="#FFD7C2"
      />
      <AmbientOrb
        color="rgba(255, 122, 69, 0.11)"
        className="-left-24 top-16 h-96 w-96"
      />
      <AmbientOrb
        color="rgba(255, 59, 127, 0.085)"
        className="-right-24 top-44 h-[26rem] w-[26rem]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Creator Studio Bento Dashboard */}
        <StaggerBento className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Card 1: Editorial Identity Card (6 cols) */}
          <StaggerTile className="lg:col-span-6">
            <BentoSurface
              theme="creator"
              hoverLift={false}
              spotlightColor="rgba(255, 122, 69, 0.12)"
              className="flex h-full flex-col justify-between p-6 sm:p-8 lg:p-9"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Link
                    href="/"
                    onClick={() => playSfx("click")}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Gateway
                  </Link>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#FF7A45]/30 bg-[#FF7A45]/10 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF9B6A]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF3B7F]" />
                    CREATE // MEDIA STUDIO
                  </span>
                </div>

                <motion.h1
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: APPLE_EASE }}
                  className="mt-7 font-sans text-5xl font-bold leading-[0.94] tracking-[-0.04em] text-white sm:text-6xl"
                >
                  VIJAY KUMAR G
                  <span className="mt-2 block font-editorial text-3xl font-normal italic tracking-normal text-[#FF9B6A] sm:text-4xl">
                    Storyteller, Strategist &amp; Filmmaker.
                  </span>
                </motion.h1>

                <div className="mt-5 flex flex-wrap items-center gap-2.5 text-base font-medium text-zinc-200 sm:text-xl">
                  <span className="font-mono text-xs text-[#FF7A45]">{"//"}</span>
                  <FlipWords words={roles} className="text-white" />
                </div>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300/90 sm:text-base">
                  Media Club President at NIAT Mangalore &amp; social media
                  strategist managing the NIAT Mangalore Media Page and AWS
                  Student Builder Group—focused on storytelling, scripting,
                  thumbnails, student content profiles, and AI video editing
                  workflows.
                </p>
              </div>

              <div className="mt-7 space-y-5 border-t border-white/[0.08] pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  <MovingBorderButton
                    beamColor="#FF7A45"
                    onClick={() => scrollTo("creator-videos")}
                    innerClassName="px-6 py-3 text-xs font-semibold"
                  >
                    <span>Explore Films &amp; Reels</span>
                    <ArrowDown className="h-3.5 w-3.5 text-[#FF9B6A]" />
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

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    Sections:
                  </span>
                  {[
                    { label: "Strategy", id: "creator-about" },
                    { label: "Craft", id: "creator-skills" },
                    { label: "YouTube", id: "creator-videos" },
                    { label: "Reels", id: "creator-reels" },
                    { label: "Moments", id: "creator-moments" },
                    { label: "AI Pipeline", id: "creator-workflow" },
                    { label: "Awards", id: "creator-leadership" },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollTo(item.id)}
                      className="rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 font-mono text-[10px] text-zinc-400 transition-colors hover:border-[#FF7A45]/45 hover:bg-[#FF7A45]/10 hover:text-white"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </BentoSurface>
          </StaggerTile>

          {/* Card 2: Interactive Showreel Cinema Stage Bento (6 cols) */}
          <StaggerTile className="lg:col-span-6">
            <BentoSurface
              theme="creator"
              hoverLift={false}
              spotlightColor="rgba(255, 59, 127, 0.13)"
              className="flex h-full flex-col justify-between p-4 sm:p-5"
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-300">
                  <Clapperboard className="h-3.5 w-3.5 text-[#FF9B6A]" />
                  <span>Studio Showreel Stage</span>
                </div>
                <span className="font-mono text-[10px] text-zinc-500">
                  {SITE_CONFIG.instagramHandle}
                </span>
              </div>

              {renderStudioStage(false)}

              {/* 4-Chapter Direct Jump Bento Strip */}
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
                        "rounded-2xl border px-3 py-2 text-left transition-all duration-200",
                        active
                          ? "border-[#FF7A45]/50 bg-[#FF7A45]/12 text-white"
                          : "border-white/[0.07] bg-black/35 text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                      )}
                    >
                      <p
                        className={cn(
                          "truncate font-mono text-[9px] uppercase tracking-wider",
                          active ? "text-[#FF9B6A]" : "text-zinc-500"
                        )}
                      >
                        {chap.label}
                      </p>
                      <p className="mt-0.5 truncate text-[11px]">{chap.scene}</p>
                    </button>
                  );
                })}
              </div>
            </BentoSurface>
          </StaggerTile>

          {/* Row 2: Varied-Size Creator Telemetry Strip (5 + 4 + 3 = 12 cols) */}
          {/* Card 3: Reach & Watch-Time Highlight (5 cols) */}
          <StaggerTile className="sm:col-span-6 lg:col-span-5">
            <BentoSurface
              theme="creator"
              interactive
              role="button"
              tabIndex={0}
              onClick={() => scrollTo("creator-metrics")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  scrollTo("creator-metrics");
                }
              }}
              spotlightColor="rgba(255, 122, 69, 0.14)"
              className="flex h-full flex-col justify-between p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF9B6A]">
                  MEDIA REACH &amp; IMPACT
                </span>
                <BentoArrowBadge theme="creator" size="sm" />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/[0.07] bg-black/40 p-3.5">
                  <div className="font-sans text-3xl font-bold tracking-tight text-white">
                    <CountUpValue value={1.5} decimals={1} suffix="L+" />
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    7-Day Media Reach
                  </div>
                </div>
                <div className="rounded-2xl border border-white/[0.07] bg-black/40 p-3.5">
                  <div className="font-sans text-3xl font-bold tracking-tight text-white">
                    <CountUpValue value={1782} />
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    YT Watch Hours
                  </div>
                </div>
              </div>

              <p className="mt-3.5 font-mono text-[10px] text-zinc-500">
                NIAT Mangalore Media &amp; @Vijaykumar92vk recorded baselines
              </p>
            </BentoSurface>
          </StaggerTile>

          {/* Card 4: Recognition & Awards Crest (4 cols) */}
          <StaggerTile className="sm:col-span-6 lg:col-span-4">
            <BentoSurface
              theme="creator"
              interactive
              role="button"
              tabIndex={0}
              onClick={() => scrollTo("creator-leadership")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  scrollTo("creator-leadership");
                }
              }}
              spotlightColor="rgba(253, 230, 138, 0.14)"
              className="flex h-full flex-col justify-between p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-amber-200">
                  <Trophy className="h-3.5 w-3.5 text-[#FF9B6A]" />
                  HONORS · 2026
                </span>
                <BentoArrowBadge theme="creator" size="sm" />
              </div>

              <div className="mt-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-sans text-3xl font-bold text-white">
                    03
                  </span>
                  <span className="font-editorial text-xl italic text-[#FF9B6A]">
                    Flagship Awards
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {[
                    "GRIT Content Creator",
                    "Outreach Excellence",
                    "Strategic Leadership",
                  ].map((award) => (
                    <span
                      key={award}
                      className="rounded-full border border-amber-200/20 bg-amber-200/[0.06] px-2.5 py-0.5 font-mono text-[10px] text-amber-100/90"
                    >
                      {award}
                    </span>
                  ))}
                </div>
              </div>
            </BentoSurface>
          </StaggerTile>

          {/* Card 5: Direct Channels & Build Switch (3 cols) */}
          <StaggerTile className="sm:col-span-12 lg:col-span-3">
            <BentoSurface
              theme="creator"
              hoverLift={false}
              spotlightColor="rgba(255, 59, 127, 0.12)"
              className="flex h-full flex-col justify-between p-5"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                CHANNELS
              </span>

              <div className="mt-3 space-y-2">
                <a
                  href={SITE_CONFIG.socials.youtube}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playSfx("click")}
                  className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs text-zinc-200 transition-colors hover:border-[#FF7A45]/45 hover:text-white"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Youtube className="h-3.5 w-3.5 shrink-0 text-[#FF7A45]" />
                    <span className="truncate">YouTube</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF9B6A]" />
                </a>

                <a
                  href={SITE_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playSfx("click")}
                  className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs text-zinc-200 transition-colors hover:border-[#FF3B7F]/45 hover:text-white"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Instagram className="h-3.5 w-3.5 shrink-0 text-[#FF3B7F]" />
                    <span className="truncate">Instagram</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF3B7F]" />
                </a>

                <button
                  type="button"
                  data-cursor-zone="code"
                  onClick={() => {
                    playSfx("switchDev");
                    setMode("dev");
                    router.push("/dev");
                  }}
                  className="group flex w-full items-center justify-between rounded-xl border border-[#CCFF00]/25 bg-[#CCFF00]/[0.07] px-3 py-2 text-xs font-medium text-[#CCFF00] transition-colors hover:border-[#CCFF00]/55 hover:bg-[#CCFF00]/15"
                >
                  <span className="flex items-center gap-2">
                    <Terminal className="h-3.5 w-3.5" />
                    <span>BUILD OS</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </BentoSurface>
          </StaggerTile>
        </StaggerBento>
      </div>

      {/* Cinema Fullscreen Modal */}
      <AnimatePresence>
        {fullscreen && (
          <motion.div
            key="create-cinema-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Fullscreen creator showreel"
            onClick={() => setFullscreen(false)}
            className="fixed inset-0 z-[92] flex items-center justify-center bg-black/92 p-4 backdrop-blur-xl sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-6xl"
            >
              {renderStudioStage(true)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
