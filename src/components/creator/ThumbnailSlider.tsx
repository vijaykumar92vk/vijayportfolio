"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Layers, MoveHorizontal, Sparkles } from "lucide-react";
import { THUMBNAIL_CASES } from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import { APPLE_EASE, BentoSurface, Reveal } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

export function ThumbnailSlider() {
  const { playSfx } = useWorld();
  const reduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [split, setSplit] = useState(52);
  const draggingRef = useRef(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const current = THUMBNAIL_CASES[activeIdx];

  const updateFromClientX = (clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(4, Math.min(96, pct)));
  };

  return (
    <section
      id="creator-thumbnails"
      className="relative border-b border-white/[0.07] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-[#FF9B6A]">
              <Layers className="h-3.5 w-3.5" />
              08 // THUMBNAIL &amp; COLOR GRADE STUDIO
            </span>
            <h2 className="mt-2.5 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Raw frame to{" "}
              <span className="font-editorial font-normal italic text-[#FF9B6A]">
                final thumbnail.
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Thumbnail case studies"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-white/[0.09] bg-[#0D0A10] p-1.5 sm:rounded-full"
          >
            {THUMBNAIL_CASES.map((item, idx) => {
              const active = activeIdx === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    playSfx("click");
                    setActiveIdx(idx);
                    setSplit(52);
                  }}
                  className={cn(
                    "relative z-10 rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors",
                    active
                      ? "font-semibold text-black"
                      : "text-zinc-400 hover:text-white"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="thumb-case-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#FF9B6A] to-[#FF7A45]"
                    />
                  )}
                  0{idx + 1}. {item.overlayBadge}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Interactive Split Comparison Bento */}
          <div className="space-y-3 lg:col-span-8">
            <div
              ref={frameRef}
              onPointerDown={(e) => {
                draggingRef.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                updateFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (draggingRef.current) {
                  updateFromClientX(e.clientX);
                }
              }}
              onPointerUp={() => {
                draggingRef.current = false;
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") setSplit((s) => Math.max(4, s - 5));
                if (e.key === "ArrowRight")
                  setSplit((s) => Math.min(96, s + 5));
              }}
              role="slider"
              aria-label="Before and after visual comparison slider"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(split)}
              tabIndex={0}
              className="relative aspect-video w-full select-none overflow-hidden rounded-[28px] border border-white/[0.11] bg-black shadow-2xl touch-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A45]"
            >
              {/* FINAL GRADED VISUAL */}
              <div className="absolute inset-0">
                <Image
                  src={current.finalImage}
                  alt={`${current.title} final grade`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  draggable={false}
                  className="object-cover"
                />
                {current.overlayHeadline && (
                  <>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
                    <div className="pointer-events-none absolute bottom-6 right-6 text-right">
                      <span className="inline-block rounded-md bg-[#FF7A45] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-black shadow-lg">
                        {current.overlayBadge}
                      </span>
                      <p className="mt-1.5 font-sans text-2xl font-bold tracking-tight text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)] sm:text-4xl">
                        {current.overlayHeadline}
                      </p>
                    </div>
                  </>
                )}
                <span className="pointer-events-none absolute right-4 top-4 rounded-full border border-[#FF7A45]/55 bg-black/75 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#FF9B6A] backdrop-blur-md">
                  FINAL GRADE · {Math.round(100 - split)}%
                </span>
              </div>

              {/* RAW IMAGE */}
              <div
                style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
                className="absolute inset-0"
              >
                <Image
                  src={current.rawImage}
                  alt={`${current.title} raw ungraded frame`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  draggable={false}
                  className="object-cover"
                />
                <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/20 bg-black/75 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-200 backdrop-blur-md">
                  RAW FRAME · {Math.round(split)}%
                </span>
              </div>

              {/* Divider Handle */}
              <div
                style={{ left: `${split}%` }}
                className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
              >
                <div className="h-full w-[2px] bg-gradient-to-b from-[#FF7A45] via-white to-[#FF3B7F] shadow-[0_0_20px_rgba(255,122,69,0.85)]" />
                <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#0D0A11] text-white shadow-xl">
                  <MoveHorizontal className="h-4 w-4 text-[#FF9B6A]" />
                </div>
              </div>
            </div>

            {/* Quick Split Presets Bar (great for mobile & keyboard) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/[0.08] bg-[#0D0A11]/80 px-4 py-2.5">
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                Drag frame or use ← / → keys
              </span>
              <div className="flex items-center gap-1.5">
                {[
                  { label: "Final Focus", val: 14 },
                  { label: "50 / 50", val: 50 },
                  { label: "Raw Focus", val: 86 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      playSfx("click");
                      setSplit(preset.val);
                    }}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-zinc-300 transition-colors hover:border-[#FF7A45]/50 hover:text-white"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Breakdown Notes Bento Card */}
          <BentoSurface
            theme="creator"
            hoverLift={false}
            spotlightColor="rgba(255, 122, 69, 0.12)"
            className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-4"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: APPLE_EASE }}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF7A45]/35 bg-[#FF7A45]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#FF9B6A]">
                    <Sparkles className="h-3 w-3" />
                    {current.focusLabel}
                  </span>
                  <span className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase text-zinc-300">
                    {current.status}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-bold tracking-tight text-white">
                  {current.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-zinc-400">
                  {current.context}
                </p>

                <ul className="mt-6 space-y-3">
                  {current.notes.map((note, idx) => (
                    <motion.li
                      key={note}
                      initial={reduced ? { opacity: 0 } : { opacity: 0, x: -6 }}
                      animate={reduced ? { opacity: 1 } : { opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.26,
                        delay: reduced ? 0 : idx * 0.05,
                        ease: APPLE_EASE,
                      }}
                      className="flex items-start gap-2.5 rounded-2xl border border-white/[0.06] bg-black/35 p-3 text-xs leading-relaxed text-zinc-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9B6A]" />
                      <span>{note}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 border-t border-white/[0.07] pt-4 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              Photoshop · DaVinci Resolve · Mobile CTR Study
            </div>
          </BentoSurface>
        </div>
      </div>
    </section>
  );
}
