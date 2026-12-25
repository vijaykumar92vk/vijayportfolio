"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass, Code2, Clapperboard, Sparkles } from "lucide-react";
import { TIMELINE_MILESTONES } from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function ScrollTimeline() {
  const { mode } = useWorld();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  // Desktop pinned horizontal GSAP ScrollTrigger timeline
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const getDistance = () =>
        Math.max(0, track.scrollWidth - section.clientWidth + 96);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.max(900, getDistance() * 1.15)}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgress(self.progress);
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  // Re-calculate ScrollTrigger geometry when active world switches height
  useEffect(() => {
    const t = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 520);
    return () => window.clearTimeout(t);
  }, [mode]);

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/10 py-20 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-16"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span
              className={cn(
                "inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em]",
                mode === "dev" ? "text-[#CCFF00]" : "text-[#FF9B6A]"
              )}
            >
              <Compass className="h-4 w-4" />
              ABOUT ME // SCROLL TIMELINE
            </span>
            <h2 className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              From lines of code to{" "}
              <span className="bg-gradient-to-r from-[#CCFF00] via-[#00E5FF] to-[#FF2E88] bg-clip-text text-transparent">
                frames in motion.
              </span>
            </h2>
          </div>

          {/* Scroll Progress Readout (desktop) */}
          <div className="hidden items-center gap-3 lg:flex">
            <span className="font-mono text-xs text-zinc-400">
              SCROLL PROGRESS
            </span>
            <div className="h-1.5 w-40 overflow-hidden rounded-full bg-white/10">
              <div
                style={{ width: `${Math.max(8, Math.round(progress * 100))}%` }}
                className="h-full rounded-full bg-gradient-to-r from-[#CCFF00] via-[#00E5FF] to-[#FF2E88] transition-all duration-100"
              />
            </div>
            <span className="w-10 font-mono text-xs font-bold text-white tabular-nums">
              {Math.round(progress * 100)}%
            </span>
          </div>
        </div>
      </div>

      {/* Horizontal Scrubbed Track on lg+, Stacked Grid on mobile/tablet */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:max-w-none lg:px-8">
        <div
          ref={trackRef}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:flex lg:w-max lg:flex-nowrap lg:gap-6 lg:pl-[max(1rem,calc((100vw-80rem)/2))]"
        >
          {TIMELINE_MILESTONES.map((item, idx) => {
            const isDev = item.world === "dev";
            const isCreator = item.world === "creator";
            return (
              <article
                key={item.year}
                className="relative flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0B0C10]/90 p-6 backdrop-blur-md transition-colors hover:border-white/25 sm:p-7 lg:w-[410px] lg:shrink-0"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest",
                        isDev
                          ? "border-[#CCFF00]/40 bg-[#CCFF00]/10 text-[#CCFF00]"
                          : isCreator
                          ? "border-[#FF2E88]/40 bg-[#FF2E88]/10 text-[#FF2E88]"
                          : "border-[#00E5FF]/40 bg-gradient-to-r from-[#CCFF00]/15 to-[#FF2E88]/15 text-white"
                      )}
                    >
                      {isDev ? (
                        <Code2 className="h-3 w-3" />
                      ) : isCreator ? (
                        <Clapperboard className="h-3 w-3" />
                      ) : (
                        <Sparkles className="h-3 w-3 text-[#00E5FF]" />
                      )}
                      {isDev
                        ? "BUILD ERA"
                        : isCreator
                        ? "CREATE ERA"
                        : "CONVERGENCE"}
                    </span>
                    <span className="font-mono text-xs text-zinc-500">
                      0{idx + 1} / 0{TIMELINE_MILESTONES.length}
                    </span>
                  </div>

                  <div className="mt-5 font-display text-6xl leading-none tracking-wider text-white/90">
                    {item.year}
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-zinc-400">
                    {item.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                  {item.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
