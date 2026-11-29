"use client";

import React from "react";
import { Quote } from "lucide-react";
import { TESTIMONIALS, CLIENT_BRANDS } from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import { cn } from "@/lib/utils";

export function TestimonialsMarquee() {
  const { mode } = useWorld();
  const row1 = [...TESTIMONIALS, ...TESTIMONIALS];
  const row2 = [...TESTIMONIALS.slice().reverse(), ...TESTIMONIALS.slice().reverse()];

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden border-t border-white/10 py-20 sm:py-24"
    >
      <div className="mx-auto mb-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <span
          className={cn(
            "inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em]",
            mode === "dev" ? "text-[#00E5FF]" : "text-[#FF6B35]"
          )}
        >
          <Quote className="h-4 w-4" />
          VOICES &amp; COLLABORATIONS
        </span>
        <h2 className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Trusted across both{" "}
          <span
            className={
              mode === "dev" ? "text-[#CCFF00]" : "text-[#FF2E88]"
            }
          >
            ecosystems.
          </span>
        </h2>
      </div>

      {/* Edge fade masks */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--bg-base)] to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--bg-base)] to-transparent sm:w-28" />

        {/* Row 1 -> Left */}
        <div className="mb-5 flex overflow-hidden">
          <div className="marquee-track flex w-max animate-marquee-left gap-5 pr-5">
            {row1.map((t, i) => (
              <div
                key={`r1-${t.id}-${i}`}
                className="flex w-[340px] shrink-0 flex-col justify-between rounded-3xl border border-white/10 bg-[#0C0D12]/90 p-6 sm:w-[400px]"
              >
                <p className="text-sm leading-relaxed text-zinc-200">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {t.author}
                    </p>
                    <p className="font-mono text-[11px] text-zinc-400">
                      {t.role} · {t.company}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider",
                      t.world === "dev"
                        ? "bg-[#CCFF00]/15 text-[#CCFF00]"
                        : "bg-[#FF2E88]/15 text-[#FF2E88]"
                    )}
                  >
                    {t.world === "dev" ? "BUILD" : "CREATE"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 -> Right */}
        <div className="flex overflow-hidden">
          <div className="marquee-track flex w-max animate-marquee-right gap-5 pr-5">
            {row2.map((t, i) => (
              <div
                key={`r2-${t.id}-${i}`}
                className="flex w-[340px] shrink-0 flex-col justify-between rounded-3xl border border-white/10 bg-[#0C0D12]/90 p-6 sm:w-[400px]"
              >
                <p className="text-sm leading-relaxed text-zinc-200">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {t.author}
                    </p>
                    <p className="font-mono text-[11px] text-zinc-400">
                      {t.role} · {t.company}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider",
                      t.world === "dev"
                        ? "bg-[#00E5FF]/15 text-[#00E5FF]"
                        : "bg-[#FF6B35]/15 text-[#FF6B35]"
                    )}
                  >
                    {t.world === "dev" ? "ENG" : "MOTION"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Partner Brand Ticker */}
      <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 opacity-60">
          {CLIENT_BRANDS.map((brand) => (
            <span
              key={brand}
              className="font-display text-lg tracking-[0.22em] text-zinc-400"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
