"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Play,
  Pause,
  Maximize2,
  X,
  Clapperboard,
  Volume2,
  VolumeX,
  RotateCcw,
} from "lucide-react";
import { SHOWREEL_CHAPTERS } from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import { cn } from "@/lib/utils";

const TOTAL_SECONDS = 48;
const REEL_FRAMES = [
  "/images/thumb-setup-final.jpg",
  "/images/thumb-motion-final.jpg",
  "/images/thumb-doc-final.jpg",
  "/images/thumb-setup-final.jpg",
];

function formatTime(sec: number) {
  const s = Math.floor(sec);
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

export function ShowreelPlayer() {
  const { playSfx } = useWorld();
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [speed, setSpeed] = useState<0.75 | 1 | 1.5>(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const interval = window.setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + 0.1 * speed;
        return next >= TOTAL_SECONDS ? 0 : next;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [playing, speed]);

  const chapterIndex = Math.min(
    SHOWREEL_CHAPTERS.length - 1,
    Math.floor(currentTime / 12)
  );
  const activeChapter = SHOWREEL_CHAPTERS[chapterIndex];
  const progressPct = (currentTime / TOTAL_SECONDS) * 100;

  const renderViewport = (isModal: boolean) => (
    <div
      className={cn(
        "group relative overflow-hidden bg-black",
        isModal
          ? "aspect-video w-full max-w-6xl rounded-3xl border border-white/15 shadow-2xl"
          : "aspect-video w-full rounded-3xl border border-white/15 shadow-[0_30px_100px_rgba(255,46,136,0.16)]"
      )}
      data-cursor="video"
      data-cursor-text={playing ? "PAUSE" : "PLAY"}
    >
      {/* Animated multi-scene visual frame */}
      <AnimatePresence mode="wait">
        <motion.img
          key={chapterIndex}
          src={REEL_FRAMES[chapterIndex]}
          alt={activeChapter.label}
          initial={{ opacity: 0.25, scale: 1.08 }}
          animate={{ opacity: 0.88, scale: playing ? 1.0 : 1.04 }}
          exit={{ opacity: 0.2, scale: 1.02 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover"
        />
      </AnimatePresence>

      {/* Cinema vignette + letterbox accents */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/60" />

      {/* Top HUD bar */}
      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 py-4 sm:px-7">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#FF2E88] backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF2E88]" />
            SHOWREEL 2026 // 4K
          </span>
          <span className="hidden rounded-full border border-white/15 bg-black/50 px-2.5 py-1 font-mono text-[10px] text-zinc-300 backdrop-blur-md sm:inline">
            24FPS · REC.709
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-zinc-300">
            {formatTime(currentTime)} / {formatTime(TOTAL_SECONDS)}
          </span>
          {isModal && (
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              aria-label="Close fullscreen showreel"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Center Kinetic Chapter Title Overlay */}
      <button
        type="button"
        onClick={() => {
          playSfx("click");
          setPlaying((p) => !p);
        }}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center focus:outline-none"
      >
        <motion.div
          key={activeChapter.label}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#FF6B35]">
            {activeChapter.label}
          </p>
          <h3 className="mt-2 font-display text-4xl tracking-wider text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.85)] sm:text-6xl lg:text-7xl">
            {chapterIndex === 0
              ? "MOTION THAT COMMANDS ATTENTION"
              : chapterIndex === 1
              ? "PRECISION KEYFRAMES & 3D DEPTH"
              : chapterIndex === 2
              ? "STORIES ENGINEERED FOR RETENTION"
              : "BUILT FOR MODERN CREATORS"}
          </h3>
          <p className="mt-2 text-xs text-zinc-300 sm:text-sm">
            {activeChapter.scene}
          </p>
        </motion.div>

        {!playing && (
          <span className="mt-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-[#FF2E88] to-[#FF6B35] text-white shadow-creator-glow">
            <Play className="ml-1 h-7 w-7 fill-current" />
          </span>
        )}
      </button>

      {/* Bottom Custom Styled Cinema Controls */}
      <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/95 via-black/70 to-transparent px-4 pb-4 pt-10 sm:px-6">
        {/* Scrubbable Progress Bar */}
        <div
          role="slider"
          aria-label="Showreel timeline"
          aria-valuemin={0}
          aria-valuemax={TOTAL_SECONDS}
          aria-valuenow={Math.round(currentTime)}
          tabIndex={0}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = Math.max(
              0,
              Math.min(1, (e.clientX - rect.left) / rect.width)
            );
            setCurrentTime(ratio * TOTAL_SECONDS);
          }}
          className="group/bar relative mb-3 h-2 w-full cursor-pointer rounded-full bg-white/15"
        >
          <div
            style={{ width: `${progressPct}%` }}
            className="h-full rounded-full bg-gradient-to-r from-[#FF2E88] to-[#FF6B35]"
          />
          {/* Chapter notch dividers */}
          {[25, 50, 75].map((pct) => (
            <span
              key={pct}
              style={{ left: `${pct}%` }}
              className="pointer-events-none absolute top-0 h-full w-[2px] bg-black/70"
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playSfx("click");
                setPlaying((p) => !p);
              }}
              aria-label={playing ? "Pause showreel" : "Play showreel"}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white transition-colors hover:bg-[#FF2E88]"
            >
              {playing ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="ml-0.5 h-4 w-4 fill-current" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                playSfx("click");
                setCurrentTime(0);
              }}
              aria-label="Restart showreel"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-zinc-300 transition-colors hover:bg-white/20 hover:text-white"
            >
              <RotateCcw className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                playSfx("click");
                setMuted((m) => !m);
              }}
              aria-label={muted ? "Unmute" : "Mute"}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-zinc-300 transition-colors hover:bg-white/20 hover:text-white"
            >
              {muted ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4 text-[#FF6B35]" />
              )}
            </button>

            {/* Live animated audio bars */}
            <div className="ml-1 hidden items-end gap-0.5 sm:flex" aria-hidden="true">
              {[10, 18, 12, 22, 14].map((h, i) => (
                <motion.span
                  key={i}
                  animate={
                    playing && !muted
                      ? { height: [6, h, 8, h * 0.85, 6] }
                      : { height: 4 }
                  }
                  transition={{
                    duration: 0.7 + i * 0.12,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-1 rounded-full bg-gradient-to-t from-[#FF2E88] to-[#FF6B35]"
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Speed toggle */}
            <button
              type="button"
              onClick={() => {
                playSfx("click");
                setSpeed((s) => (s === 1 ? 1.5 : s === 1.5 ? 0.75 : 1));
              }}
              className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 font-mono text-[11px] text-zinc-200 hover:bg-white/15"
            >
              {speed}x
            </button>

            {!isModal && (
              <button
                type="button"
                onClick={() => {
                  playSfx("click");
                  setFullscreen(true);
                }}
                aria-label="Open cinema fullscreen preview"
                className="flex items-center gap-1.5 rounded-lg border border-[#FF2E88]/45 bg-[#FF2E88]/15 px-3 py-1.5 font-mono text-[11px] font-semibold text-white hover:bg-[#FF2E88]"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Cinema Mode</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section id="creator-showreel" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#FF2E88]">
              <Clapperboard className="h-4 w-4" />
              01 // DIRECTOR&apos;S CUT SHOWREEL
            </span>
            <h2 className="mt-2 font-display text-5xl tracking-wider text-white sm:text-7xl">
              FEEL THE{" "}
              <span className="bg-gradient-to-r from-[#FF2E88] to-[#FF6B35] bg-clip-text text-transparent">
                RHYTHM &amp; CUT.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Interactive 4-chapter showreel preview with live scrubbing, speed
            controls, and Cinema Fullscreen Mode.
          </p>
        </div>

        {renderViewport(false)}

        {/* Interactive Chapter Selector Strip */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
                  "rounded-2xl border p-4 text-left transition-all",
                  active
                    ? "border-[#FF2E88]/60 bg-[#FF2E88]/12"
                    : "border-white/10 bg-[#120D10]/80 hover:border-white/25"
                )}
              >
                <p
                  className={cn(
                    "font-mono text-[10px] uppercase tracking-widest",
                    active ? "text-[#FF6B35]" : "text-zinc-500"
                  )}
                >
                  {chap.label}
                </p>
                <p className="mt-1.5 text-xs text-zinc-300">{chap.scene}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cinema Fullscreen Modal */}
      <AnimatePresence>
        {fullscreen && (
          <motion.div
            key="cinema-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreen(false)}
            className="fixed inset-0 z-[92] flex items-center justify-center bg-black/92 p-4 backdrop-blur-xl sm:p-8"
          >
            <div onClick={(e) => e.stopPropagation()} className="w-full max-w-6xl">
              {renderViewport(true)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
