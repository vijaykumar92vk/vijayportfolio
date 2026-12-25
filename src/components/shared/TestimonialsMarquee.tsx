"use client";

import React from "react";
import { Award } from "lucide-react";
import { ACHIEVEMENTS, SOFT_SKILLS } from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import { cn } from "@/lib/utils";

export function TestimonialsMarquee() {
  const { mode } = useWorld();
  const row1 = [...ACHIEVEMENTS, ...ACHIEVEMENTS];
  const row2 = [...SOFT_SKILLS, ...SOFT_SKILLS, ...SOFT_SKILLS];

  return (
    <section
      id="recognition"
      className="relative overflow-hidden border-t border-white/10 py-20 sm:py-24"
    >
      <div className="mx-auto mb-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <span
            className={cn(
              "inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em]",
              mode === "dev" ? "text-[#00E5FF]" : "text-[#FF9B6A]"
            )}
        >
          <Award className="h-4 w-4" />
          RECOGNITION &amp; CORE STRENGTHS
        </span>
        <h2 className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Awards, milestones &amp;{" "}
          <span
            className={mode === "dev" ? "text-[#CCFF00]" : "font-editorial font-normal italic text-[#FF9B6A]"}
          >
            soft skills.
          </span>
        </h2>
      </div>

      {/* Edge fade masks */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--bg-base)] to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--bg-base)] to-transparent sm:w-28" />

        {/* Row 1 -> Authentic Achievements & Creator Milestones */}
        <div className="mb-5 flex overflow-hidden">
          <div className="marquee-track flex w-max animate-marquee-left gap-5 pr-5">
            {row1.map((item, i) => (
              <div
                key={`ach-${item.id}-${i}`}
                className="flex w-[330px] shrink-0 flex-col justify-between rounded-3xl border border-white/10 bg-[#0C0D12]/90 p-6 sm:w-[380px]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
                    <span
                      className={cn(
                        item.world === "creator"
                          ? "text-[#FF9B6A]"
                          : "text-[#00E5FF]"
                      )}
                    >
                      {item.category}
                    </span>
                    {item.year && (
                      <span className="text-zinc-500">{item.year}</span>
                    )}
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 -> Authentic Soft Skills Ticker */}
        <div className="flex overflow-hidden">
          <div className="marquee-track flex w-max animate-marquee-right gap-3 pr-3">
            {row2.map((skill, i) => (
              <div
                key={`soft-${skill}-${i}`}
                className="flex shrink-0 items-center gap-2 rounded-2xl border border-white/10 bg-[#0C0D12]/90 px-5 py-3 font-mono text-xs text-zinc-200"
              >
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    mode === "dev" ? "bg-[#CCFF00]" : "bg-[#FF7A45]"
                  )}
                />
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
