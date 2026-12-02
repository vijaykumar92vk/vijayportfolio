"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { BarChart3, Palette } from "lucide-react";
import {
  CREATIVE_SKILL_GROUPS,
  CREATOR_METRICS,
  SkillLevel,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

const LEVEL_BADGE: Record<SkillLevel, string> = {
  Proficient: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
  "Working Knowledge": "border-[#FF6B35]/40 bg-[#FF6B35]/10 text-[#FF6B35]",
  Learning: "border-[#FF2E88]/40 bg-[#FF2E88]/10 text-[#FF2E88]",
  Exploring: "border-purple-400/40 bg-purple-400/10 text-purple-300",
};

function CountUpMetric({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const isFloat = !Number.isInteger(value);
    const start = performance.now();
    const duration = 1100;
    let raf = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const curr = value * eased;
      setDisplay(isFloat ? Number(curr.toFixed(1)) : Math.round(curr));
      if (t < 1) raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {Number.isInteger(value) ? display.toLocaleString() : display}
      {suffix}
    </span>
  );
}

export function SocialMetrics() {
  return (
    <section id="creator-metrics" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#FF2E88]">
              <BarChart3 className="h-4 w-4" />
              05 // CREATOR ANALYTICS &amp; MEDIA TOOLKIT
            </span>
            <h2 className="mt-2 font-display text-5xl tracking-wider text-white sm:text-6xl">
              REAL METRICS &amp;{" "}
              <span className="bg-gradient-to-r from-[#FF2E88] to-[#FF6B35] bg-clip-text text-transparent">
                CREATIVE ARSENAL.
              </span>
            </h2>
          </div>
          <p className="max-w-sm font-mono text-[11px] text-zinc-400">
            Baseline analytics recorded from YouTube, Instagram &amp; NIAT
            Mangalore Media Club dashboards (Oct 2026).
          </p>
        </div>

        {/* Authentic Creator Analytics Stat Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CREATOR_METRICS.map((metric) => {
            const max = Math.max(...metric.spark);
            const points = metric.spark
              .map((v, idx) => {
                const x = (idx / (metric.spark.length - 1)) * 120;
                const y = 34 - (v / max) * 28;
                return `${x},${y}`;
              })
              .join(" ");

            return (
              <div
                key={metric.label}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#120D10]/90 p-6 transition-colors hover:border-[#FF2E88]/45"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                    {metric.label}
                  </p>
                  <div className="mt-3 font-display text-5xl tracking-wide text-white">
                    <CountUpMetric
                      value={metric.value}
                      suffix={metric.suffix}
                    />
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">{metric.detail}</p>
                </div>

                <svg viewBox="0 0 120 38" className="mt-5 h-10 w-full">
                  <polyline
                    fill="none"
                    stroke="url(#sparkGrad)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={points}
                  />
                  <defs>
                    <linearGradient id="sparkGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FF2E88" />
                      <stop offset="100%" stopColor="#FF6B35" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            );
          })}
        </div>

        {/* Complete Creative & Media Skills Matrix with Honest Proficiency Tiers */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {CREATIVE_SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#120D10]/90 p-6"
            >
              <div>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FF6B35]">
                  <Palette className="h-4 w-4" />
                  {group.title}
                </div>

                {/* Tools with honest proficiency badges */}
                <div className="mt-4 space-y-2">
                  {group.tools.map((t) => (
                    <div
                      key={t.name}
                      className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/40 px-3 py-2"
                    >
                      <span className="text-xs font-semibold text-white">
                        {t.name}
                      </span>
                      <span
                        className={cn(
                          "rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider",
                          LEVEL_BADGE[t.level]
                        )}
                      >
                        {t.level}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Creative Capabilities */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
