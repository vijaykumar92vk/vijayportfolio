"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Share2,
  Eye,
  Smartphone,
  Play,
  Pause,
} from "lucide-react";
import { VERTICAL_REELS } from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import { cn } from "@/lib/utils";

export function ReelsCarousel() {
  const { playSfx } = useWorld();
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);
  }, [activeIndex]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveIndex((idx) => (idx + 1) % VERTICAL_REELS.length);
          return 0;
        }
        return prev + 1.4;
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [playing]);

  const goPrev = () => {
    playSfx("click");
    setActiveIndex(
      (i) => (i - 1 + VERTICAL_REELS.length) % VERTICAL_REELS.length
    );
  };

  const goNext = () => {
    playSfx("click");
    setActiveIndex((i) => (i + 1) % VERTICAL_REELS.length);
  };

  const activeBeat = Math.min(
    3,
    Math.floor((progress / 100) * 4)
  );

  return (
    <section id="creator-reels" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#FF6B35]">
              <Smartphone className="h-4 w-4" />
              04 // VERTICAL REELS &amp; SHORTS
            </span>
            <h2 className="mt-2 font-display text-5xl tracking-wider text-white sm:text-6xl">
              9:16 SCROLL{" "}
              <span className="text-[#FF2E88]">STOPPERS.</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous reel"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#FF2E88] hover:bg-[#FF2E88]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next reel"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#FF2E88] hover:bg-[#FF2E88]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Interactive Draggable / Swipeable Deck */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={(_, info) => {
            if (info.offset.x < -55) goNext();
            else if (info.offset.x > 55) goPrev();
          }}
          data-cursor="drag"
          data-cursor-text="SWIPE"
          className="grid grid-cols-1 items-center gap-5 md:grid-cols-3"
        >
          {[-1, 0, 1].map((offset) => {
            const idx =
              (activeIndex + offset + VERTICAL_REELS.length) %
              VERTICAL_REELS.length;
            const reel = VERTICAL_REELS[idx];
            const isCenter = offset === 0;

            return (
              <motion.div
                key={`${reel.id}-${offset}`}
                layout
                animate={{
                  scale: isCenter ? 1 : 0.9,
                  opacity: isCenter ? 1 : 0.52,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 26 }}
                onClick={() => {
                  if (!isCenter) {
                    playSfx("click");
                    setActiveIndex(idx);
                  } else {
                    playSfx("click");
                    setPlaying((p) => !p);
                  }
                }}
                className={cn(
                  "relative mx-auto aspect-[9/16] w-full max-w-[320px] cursor-pointer overflow-hidden rounded-[2rem] border bg-black shadow-2xl",
                  isCenter
                    ? "border-[#FF2E88]/70 shadow-[0_25px_80px_rgba(255,46,136,0.28)]"
                    : "hidden border-white/10 md:block"
                )}
              >
                {/* Background art with slow zoom when active */}
                <motion.img
                  src={reel.thumbnail}
                  alt={reel.title}
                  animate={{
                    scale: isCenter && playing ? [1.02, 1.12, 1.02] : 1.02,
                  }}
                  transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                  className="h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.18) 40%, ${reel.accent}44 76%, rgba(0,0,0,0.94) 100%)`,
                  }}
                />

                {/* Top Story Progress Bars */}
                <div className="absolute inset-x-4 top-4 z-20 flex gap-1.5">
                  {reel.beats.map((_, bIdx) => {
                    const segWidth = !isCenter
                      ? 0
                      : bIdx < activeBeat
                      ? 100
                      : bIdx === activeBeat
                      ? ((progress % 25) / 25) * 100
                      : 0;
                    return (
                      <div
                        key={bIdx}
                        className="h-1 flex-1 overflow-hidden rounded-full bg-white/25"
                      >
                        <div
                          style={{ width: `${segWidth}%` }}
                          className="h-full rounded-full bg-white"
                        />
                      </div>
                    );
                  })}
                </div>

                {/* Top Platform Badge & Play toggle */}
                <div className="absolute inset-x-4 top-8 z-20 flex items-center justify-between">
                  <span className="rounded-full bg-black/65 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
                    {reel.platform} · {reel.duration}
                  </span>
                  {isCenter && (
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md">
                      {playing ? (
                        <Pause className="h-3.5 w-3.5" />
                      ) : (
                        <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                      )}
                    </span>
                  )}
                </div>

                {/* Center Active Beat Pill */}
                {isCenter && (
                  <div className="absolute inset-x-5 top-1/2 z-20 -translate-y-1/2 text-center">
                    <span className="inline-block rounded-full border border-white/25 bg-black/70 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#FF6B35] backdrop-blur-md">
                      BEAT 0{activeBeat + 1} · {reel.beats[activeBeat]}
                    </span>
                    <p className="mt-3 font-display text-3xl leading-none tracking-wide text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
                      {reel.title}
                    </p>
                  </div>
                )}

                {/* Right Social Metrics Rail */}
                <div className="absolute bottom-24 right-3.5 z-20 flex flex-col items-center gap-3.5 text-white">
                  <div className="flex flex-col items-center">
                    <Eye className="h-4 w-4 text-[#FF6B35]" />
                    <span className="mt-0.5 font-mono text-[10px]">
                      {reel.views}
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Heart className="h-4 w-4 fill-[#FF2E88] text-[#FF2E88]" />
                    <span className="mt-0.5 font-mono text-[10px]">
                      {reel.likes}
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Share2 className="h-4 w-4 text-zinc-200" />
                    <span className="mt-0.5 font-mono text-[10px]">
                      {reel.shares}
                    </span>
                  </div>
                </div>

                {/* Bottom Caption */}
                <div className="absolute inset-x-4 bottom-5 z-20 pr-10">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#FF2E88]">
                    @vijaykumar92vk
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs leading-snug text-zinc-200">
                    {reel.hook}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Dot indicators */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {VERTICAL_REELS.map((r, i) => (
            <button
              key={r.id}
              type="button"
              onClick={() => {
                playSfx("click");
                setActiveIndex(i);
              }}
              aria-label={`Select reel ${i + 1}`}
              className={cn(
                "h-2 rounded-full transition-all",
                i === activeIndex
                  ? "w-8 bg-gradient-to-r from-[#FF2E88] to-[#FF6B35]"
                  : "w-2 bg-white/20 hover:bg-white/40"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
