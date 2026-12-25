"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  X,
} from "lucide-react";
import { CREATOR_PHOTOS } from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import { APPLE_EASE, BentoSurface, Reveal } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

/**
 * Animated 3:4 Creator Photo Bento Deck
 * Preserves all 8 face-framed event/award photos with auto/manual toggle,
 * keyboard arrow support, smooth spring card stack, and full-frame lightbox.
 */
export function CreatorPhotoGallery() {
  const { playSfx } = useWorld();
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (reduced) {
      setAutoplay(false);
    }
  }, [reduced]);

  useEffect(() => {
    if (!autoplay || lightboxOpen) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % CREATOR_PHOTOS.length);
    }, 3800);
    return () => window.clearInterval(id);
  }, [autoplay, lightboxOpen]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight")
        setActive((prev) => (prev + 1) % CREATOR_PHOTOS.length);
      if (e.key === "ArrowLeft")
        setActive(
          (prev) => (prev - 1 + CREATOR_PHOTOS.length) % CREATOR_PHOTOS.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen]);

  const handlePrev = () => {
    playSfx("click");
    setActive(
      (prev) => (prev - 1 + CREATOR_PHOTOS.length) % CREATOR_PHOTOS.length
    );
  };

  const handleNext = () => {
    playSfx("click");
    setActive((prev) => (prev + 1) % CREATOR_PHOTOS.length);
  };

  const current = CREATOR_PHOTOS[active];

  return (
    <section
      id="creator-moments"
      className="relative overflow-x-clip border-b border-white/[0.07] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-[#FF9B6A]">
              <Camera className="h-3.5 w-3.5" />
              05 {"//"} CREATOR MOMENTS &amp; CAMPUS HIGHLIGHTS
            </span>
            <h2 className="mt-2.5 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Stages, events &amp;{" "}
              <span className="font-editorial font-normal italic text-[#FF9B6A]">
                real moments.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playSfx("click");
                setAutoplay((a) => !a);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 font-mono text-[11px] text-zinc-200 transition-colors hover:border-[#FF7A45]/50 hover:text-white"
            >
              {autoplay ? (
                <>
                  <Pause className="h-3 w-3 text-[#FF9B6A]" />
                  <span>Auto Toggle</span>
                </>
              ) : (
                <>
                  <Play className="h-3 w-3 text-[#FF9B6A]" />
                  <span>Paused</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photo"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-zinc-200 transition-colors hover:border-[#FF7A45] hover:bg-[#FF7A45] hover:text-black"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photo"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-zinc-200 transition-colors hover:border-[#FF7A45] hover:bg-[#FF7A45] hover:text-black"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </Reveal>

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

                  if (offset > 3 && offset < CREATOR_PHOTOS.length - 1) {
                    return null;
                  }

                  const rotateDeg = reduced
                    ? 0
                    : offset === 0
                    ? 0
                    : offset === 1
                    ? 4
                    : offset === 2
                    ? -4
                    : 2;

                  return (
                    <motion.div
                      key={photo.id}
                      initial={
                        reduced
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.92, y: 18, rotate: 4 }
                      }
                      animate={{
                        opacity: isActive
                          ? 1
                          : Math.max(0.28, 0.74 - offset * 0.16),
                        scale: isActive ? 1 : 1 - offset * 0.045,
                        x: isActive ? 0 : offset * 8,
                        y: isActive ? 0 : offset * 6,
                        rotate: rotateDeg,
                        zIndex: isActive ? 30 : 20 - offset,
                      }}
                      exit={
                        reduced
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.9, x: -34, rotate: -6 }
                      }
                      transition={
                        reduced
                          ? { duration: 0.16 }
                          : { type: "spring", stiffness: 260, damping: 26 }
                      }
                      onClick={handleNext}
                      role="button"
                      tabIndex={isActive ? 0 : -1}
                      aria-label={`Next creator moment photo. Currently showing ${photo.title}`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") {
                          e.preventDefault();
                          handleNext();
                        } else if (e.key === "ArrowLeft") {
                          e.preventDefault();
                          handlePrev();
                        }
                      }}
                      className={cn(
                        "absolute inset-0 cursor-pointer overflow-hidden rounded-[28px] border bg-[#0E0B12] shadow-[0_28px_75px_rgba(0,0,0,0.78)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A45]",
                        isActive ? "border-[#FF7A45]/55" : "border-white/10"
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
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070609]/85 via-transparent to-transparent" />
                      {isActive && (
                        <>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              playSfx("click");
                              setLightboxOpen(true);
                            }}
                            aria-label="Inspect full frame photo"
                            className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-colors hover:border-[#FF7A45] hover:bg-[#FF7A45] hover:text-black"
                          >
                            <Maximize2 className="h-3.5 w-3.5" />
                          </button>

                          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2">
                            <span className="rounded-full border border-[#FF7A45]/45 bg-black/75 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#FF9B6A] backdrop-blur-md">
                              {photo.tag}
                            </span>
                            <span className="rounded-full border border-white/15 bg-black/75 px-2.5 py-1 font-mono text-[10px] text-zinc-200 tabular-nums backdrop-blur-md">
                              0{active + 1} / 0{CREATOR_PHOTOS.length}
                            </span>
                          </div>
                        </>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Active Caption Bento Card + 3:4 Thumbnail Bento Mosaic */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <BentoSurface
              theme="creator"
              hoverLift={false}
              spotlightColor="rgba(255, 122, 69, 0.13)"
              className="p-6 sm:p-8"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: APPLE_EASE }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-widest">
                    <span className="text-[#FF9B6A]">{current.tag}</span>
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

              {/* Progress Bars */}
              <div className="mt-6 flex gap-1.5">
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
                        ? "bg-gradient-to-r from-[#FF7A45] to-[#FF3B7F]"
                        : "bg-white/10 hover:bg-white/25"
                    )}
                  />
                ))}
              </div>
            </BentoSurface>

            {/* 8-Photo 3:4 Bento Thumbnail Selector */}
            <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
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
                      "group relative aspect-[3/4] overflow-hidden rounded-2xl border bg-[#0E0B12] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A45]",
                      isSelected
                        ? "scale-[1.02] border-[#FF7A45] ring-2 ring-[#FF7A45]/35"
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
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                    <span
                      className={cn(
                        "absolute bottom-1.5 left-2 font-mono text-[9px] font-semibold",
                        isSelected ? "text-[#FF9B6A]" : "text-white/90"
                      )}
                    >
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Frame Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            key="moment-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            className="fixed inset-0 z-[92] flex items-center justify-center bg-black/92 p-4 backdrop-blur-xl sm:p-8"
          >
            <motion.div
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.24, ease: APPLE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-lg flex-col overflow-hidden rounded-[28px] border border-white/15 bg-[#0D0A11] p-4 shadow-2xl"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-black">
                <Image
                  src={current.src}
                  alt={current.title}
                  fill
                  sizes="(max-width: 640px) 92vw, 480px"
                  style={{
                    objectPosition: current.objectPosition || "50% 20%",
                  }}
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close photo lightbox"
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white hover:bg-white hover:text-black"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 px-1">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#FF9B6A]">
                    {current.tag}
                  </p>
                  <h4 className="mt-0.5 text-lg font-bold text-white">
                    {current.title}
                  </h4>
                  <p className="mt-1 text-xs text-zinc-400">
                    {current.caption}
                  </p>
                </div>
                <div className="flex shrink-0 gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous photo"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-[#FF7A45] hover:text-black"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next photo"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-[#FF7A45] hover:text-black"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
