"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal, Layers, CheckCircle2, Sparkles } from "lucide-react";
import { THUMBNAIL_CASES } from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import { cn } from "@/lib/utils";

export function ThumbnailSlider() {
  const { playSfx } = useWorld();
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
    <section id="creator-thumbnails" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#FF2E88]">
              <Layers className="h-4 w-4" />
              03 // THUMBNAIL PACKAGING LAB
            </span>
            <h2 className="mt-2 font-display text-5xl tracking-wider text-white sm:text-6xl">
              RAW FRAME TO{" "}
              <span className="bg-gradient-to-r from-[#FF2E88] to-[#FF6B35] bg-clip-text text-transparent">
                VIRAL CLICK.
              </span>
            </h2>
          </div>

          {/* Case study tabs */}
          <div className="flex flex-wrap gap-2">
            {THUMBNAIL_CASES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  playSfx("click");
                  setActiveIdx(idx);
                  setSplit(52);
                }}
                className={cn(
                  "rounded-xl border px-3.5 py-2 font-mono text-xs transition-all",
                  activeIdx === idx
                    ? "border-[#FF2E88] bg-[#FF2E88] font-bold text-white shadow-creator-glow"
                    : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white"
                )}
              >
                0{idx + 1}. {item.title.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Before/After Split Comparison Stage */}
          <div className="lg:col-span-8">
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
                if (e.key === "ArrowRight") setSplit((s) => Math.min(96, s + 5));
              }}
              role="slider"
              aria-label="Before and after thumbnail comparison slider"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(split)}
              tabIndex={0}
              data-cursor="drag"
              data-cursor-text="WIPE"
              className="relative aspect-video w-full select-none overflow-hidden rounded-3xl border border-white/15 bg-black touch-none"
            >
              {/* FINAL THUMBNAIL (Full Right Layer) */}
              <div className="absolute inset-0">
                <Image
                  src={current.finalImage}
                  alt={`${current.title} final thumbnail`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  draggable={false}
                  className="object-cover"
                />
                {/* Crisp viral packaging typography overlay on FINAL side */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
                <div className="pointer-events-none absolute bottom-6 right-6 text-right">
                  <span className="inline-block rounded-md bg-[#FF2E88] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-white shadow-lg">
                    {current.overlayBadge}
                  </span>
                  <p className="mt-1 font-display text-3xl tracking-wider text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)] sm:text-5xl">
                    {current.overlayHeadline}
                  </p>
                </div>
                <span className="pointer-events-none absolute right-4 top-4 rounded-full border border-[#FF2E88]/60 bg-black/75 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#FF2E88] backdrop-blur-md">
                  FINAL · {current.ctrAfter} CTR
                </span>
              </div>

              {/* RAW IMAGE (Clipped Left Layer) */}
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
                <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/20 bg-black/75 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-300 backdrop-blur-md">
                  RAW / UNGRADED · {current.ctrBefore} CTR
                </span>
              </div>

              {/* Draggable Divider Line & Handle */}
              <div
                style={{ left: `${split}%` }}
                className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
              >
                <div className="h-full w-[2px] bg-gradient-to-b from-[#FF2E88] via-white to-[#FF6B35] shadow-[0_0_20px_rgba(255,46,136,0.9)]" />
                <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#120C10] text-white shadow-[0_0_30px_rgba(255,46,136,0.65)]">
                  <MoveHorizontal className="h-5 w-5" />
                </div>
              </div>
            </div>
          </div>

          {/* Breakdown & Metrics Panel */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#120D10]/90 p-6 sm:p-7 lg:col-span-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF6B35]/40 bg-[#FF6B35]/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#FF6B35]">
                <Sparkles className="h-3 w-3" />
                {current.lift}
              </span>
              <h3 className="mt-4 text-2xl font-bold text-white">
                {current.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-zinc-400">
                {current.client}
              </p>

              {/* Before vs After CTR comparison */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-black/40 p-3.5">
                  <p className="font-mono text-[10px] uppercase text-zinc-500">
                    Before CTR
                  </p>
                  <p className="mt-1 font-mono text-2xl font-bold text-zinc-400">
                    {current.ctrBefore}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#FF2E88]/40 bg-[#FF2E88]/10 p-3.5">
                  <p className="font-mono text-[10px] uppercase text-[#FF2E88]">
                    After CTR
                  </p>
                  <p className="mt-1 font-mono text-2xl font-bold text-white">
                    {current.ctrAfter}
                  </p>
                </div>
              </div>

              {/* Packaging Notes */}
              <ul className="mt-6 space-y-3">
                {current.notes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B35]" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              Drag handle or use ← / → arrow keys to compare
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
