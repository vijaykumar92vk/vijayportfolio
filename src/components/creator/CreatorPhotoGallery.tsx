"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { CREATOR_PHOTOS } from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import { SpotlightCard } from "@/components/ui/aceternity";
import { cn } from "@/lib/utils";

/**
 * Animated 3:4 Creator Photo Deck (Aceternity stacked card switcher)
 * displaying enhanced 3:4 event, award, and campus media moments with
 * clean face-preserving framing and smooth auto/manual toggling.
 */
export function CreatorPhotoGallery() {
  const { playSfx } = useWorld();
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % CREATOR_PHOTOS.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [autoplay]);

  const handlePrev = () => {
    playSfx("click");
    setActive((prev) => (prev - 1 + CREATOR_PHOTOS.length) % CREATOR_PHOTOS.length);
  };

  const handleNext = () => {
    playSfx("click");
    setActive((prev) => (prev + 1) % CREATOR_PHOTOS.length);
  };

  const current = CREATOR_PHOTOS[active];

  return (
    <section
      id="creator-moments"
      className="relative overflow-x-clip border-b border-white/[0.07] bg-[#060608] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">
              <Camera className="h-3.5 w-3.5 text-[#38BDF8]" />
              05 {"//"} CREATOR MOMENTS &amp; CAMPUS HIGHLIGHTS
            </span>
            <h2 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Stages, events &amp;{" "}
              <span className="text-[#38BDF8]">real moments.</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playSfx("click");
                setAutoplay((a) => !a);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-2 font-mono text-[11px] text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
            >
              {autoplay ? (
                <>
                  <Pause className="h-3 w-3 text-[#38BDF8]" />
                  <span>Auto Toggle</span>
                </>
              ) : (
                <>
                  <Play className="h-3 w-3 text-[#38BDF8]" />
                  <span>Paused</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photo"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-zinc-300 transition-colors hover:border-white hover:bg-white hover:text-black"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photo"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-zinc-300 transition-colors hover:border-white hover:bg-white hover:text-black"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Stacked Animated 3:4 Photo Deck */}
          <div className="min-w-0 px-3 sm:px-0 lg:col-span-5">
            <div className="relative mx-auto aspect-[3/4] w-full max-w-[300px] sm:max-w-[380px]">
              <AnimatePresence initial={false} mode="popLayout">
                {CREATOR_PHOTOS.map((photo, index) => {
                  const isActive = index === active;
                  const offset =
                    (index - active + CREATOR_PHOTOS.length) %
                    CREATOR_PHOTOS.length;

                  // Only render top 4 cards in stack for crisp layering & performance
                  if (offset > 3 && offset < CREATOR_PHOTOS.length - 1) {
                    return null;
                  }

                  const rotateDeg =
                    offset === 0
                      ? 0
                      : offset === 1
                      ? 4
                      : offset === 2
                      ? -4
                      : 2;

                  return (
                    <motion.div
                      key={photo.id}
                      initial={{
                        opacity: 0,
                        scale: 0.92,
                        y: 18,
                        rotate: 4,
                      }}
                      animate={{
                        opacity: isActive ? 1 : Math.max(0.28, 0.72 - offset * 0.16),
                        scale: isActive ? 1 : 1 - offset * 0.045,
                        x: isActive ? 0 : offset * 8,
                        y: isActive ? 0 : offset * 6,
                        rotate: rotateDeg,
                        zIndex: isActive ? 30 : 20 - offset,
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.9,
                        x: -36,
                        rotate: -6,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 26,
                      }}
                      onClick={handleNext}
                      className={cn(
                        "absolute inset-0 cursor-pointer overflow-hidden rounded-3xl border bg-[#090A0D] shadow-[0_24px_70px_rgba(0,0,0,0.75)]",
                        isActive
                          ? "border-[#38BDF8]/45"
                          : "border-white/10"
                      )}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.title}
                        fill
                        sizes="(max-width: 768px) 90vw, 390px"
                        style={{
                          objectPosition: photo.objectPosition || "50% 20%",
                        }}
                        className="object-cover"
                        priority={index === 0}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060608]/85 via-transparent to-transparent" />
                      {isActive && (
                        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2">
                          <span className="rounded-full border border-[#38BDF8]/45 bg-black/75 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#38BDF8] backdrop-blur-md">
                            {photo.tag}
                          </span>
                          <span className="rounded-full border border-white/15 bg-black/75 px-2.5 py-1 font-mono text-[10px] text-zinc-300 tabular-nums backdrop-blur-md">
                            0{active + 1} / 0{CREATOR_PHOTOS.length}
                          </span>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Active Photo Details + 3:4 Thumbnail Toggle Grid */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <SpotlightCard
              spotlightColor="rgba(56, 189, 248, 0.12)"
              className="p-6 sm:p-8"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-widest">
                    <span className="text-[#38BDF8]">{current.tag}</span>
                    <span className="text-zinc-500">
                      FRAME 0{active + 1} / 0{CREATOR_PHOTOS.length} · 3:4
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {current.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                    {current.caption}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Progress indicator */}
              <div className="mt-5 flex gap-1.5">
                {CREATOR_PHOTOS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-label={`View photo ${idx + 1}: ${p.title}`}
                    onClick={() => {
                      playSfx("click");
                      setActive(idx);
                    }}
                    className={cn(
                      "h-1.5 flex-1 rounded-full transition-all duration-300",
                      idx === active
                        ? "bg-[#38BDF8]"
                        : "bg-white/10 hover:bg-white/25"
                    )}
                  />
                ))}
              </div>
            </SpotlightCard>

            {/* 3:4 Thumbnail Toggle Strip (All 8 Photos) */}
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              {CREATOR_PHOTOS.map((photo, idx) => {
                const isSelected = idx === active;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => {
                      playSfx("click");
                      setActive(idx);
                    }}
                    className={cn(
                      "group relative aspect-[3/4] overflow-hidden rounded-2xl border bg-[#090A0D] transition-all duration-300",
                      isSelected
                        ? "scale-[1.02] border-[#38BDF8] ring-2 ring-[#38BDF8]/30"
                        : "border-white/10 opacity-60 hover:border-white/30 hover:opacity-100"
                    )}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.title}
                      fill
                      sizes="(max-width: 768px) 22vw, 140px"
                      style={{
                        objectPosition: photo.objectPosition || "50% 20%",
                      }}
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute bottom-1.5 left-2 font-mono text-[9px] font-semibold text-white/90">
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
