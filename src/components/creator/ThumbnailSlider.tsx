"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal, Layers, CheckCircle2, Sparkles } from "lucide-react";
import { THUMBNAIL_CASES } from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import { SpotlightCard } from "@/components/ui/aceternity";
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
    <section
      id="creator-thumbnails"
      className="relative border-b border-white/[0.07] bg-[#060608] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">
              <Layers className="h-3.5 w-3.5 text-[#38BDF8]" />
              08 // THUMBNAIL &amp; COLOR GRADE LAB
            </span>
            <h2 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Raw frame to{" "}
              <span className="text-[#38BDF8]">final thumbnail.</span>
            </h2>
          </div>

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
                  "rounded-full border px-4 py-1.5 font-mono text-xs transition-all",
                  activeIdx === idx
                    ? "border-white bg-white font-semibold text-black"
                    : "border-white/12 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white"
                )}
              >
                0{idx + 1}. {item.overlayBadge}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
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
              aria-label="Before and after visual comparison slider"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(split)}
              tabIndex={0}
              className="relative aspect-video w-full select-none overflow-hidden rounded-3xl border border-white/[0.1] bg-black touch-none"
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
                      <span className="inline-block rounded-md bg-[#38BDF8] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-black shadow-lg">
                        {current.overlayBadge}
                      </span>
                      <p className="mt-1.5 font-sans text-2xl font-bold tracking-tight text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)] sm:text-4xl">
                        {current.overlayHeadline}
                      </p>
                    </div>
                  </>
                )}
                <span className="pointer-events-none absolute right-4 top-4 rounded-full border border-[#38BDF8]/50 bg-black/75 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#38BDF8] backdrop-blur-md">
                  FINAL EDIT &amp; GRADE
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
                <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/20 bg-black/75 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-300 backdrop-blur-md">
                  RAW / UNGRADED
                </span>
              </div>

              {/* Divider */}
              <div
                style={{ left: `${split}%` }}
                className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
              >
                <div className="h-full w-[2px] bg-gradient-to-b from-[#38BDF8] via-white to-[#38BDF8] shadow-[0_0_20px_rgba(56,189,248,0.8)]" />
                <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#090A0D] text-white shadow-xl">
                  <MoveHorizontal className="h-4 w-4" />
                </div>
              </div>
            </div>
          </div>

          <SpotlightCard
            spotlightColor="rgba(56, 189, 248, 0.1)"
            className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-4"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#38BDF8]">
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
                {current.notes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-white/[0.07] pt-4 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              Drag slider or use ← / → keys to compare
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
