"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { BarChart3 } from "lucide-react";
import { CLIENT_BRANDS, CREATOR_METRICS } from "@/data/portfolio";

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
    const duration = 1200;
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
      {display}
      {suffix}
    </span>
  );
}

export function SocialMetrics() {
  return (
    <section id="creator-metrics" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#FF2E88]">
            <BarChart3 className="h-4 w-4" />
            05 // GROWTH ANALYTICS &amp; BRANDS
          </span>
          <h2 className="mt-2 font-display text-5xl tracking-wider text-white sm:text-6xl">
            CREATIVE CRAFT,{" "}
            <span className="bg-gradient-to-r from-[#FF2E88] to-[#FF6B35] bg-clip-text text-transparent">
              MEASURABLE SCALE.
            </span>
          </h2>
        </div>

        {/* Stat Blocks with Sparklines */}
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

        {/* Client & Collaborator Brand Strip */}
        <div className="mt-8 rounded-3xl border border-white/10 bg-black/50 p-6">
          <p className="mb-4 text-center font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-500">
            CREATORS, CHANNELS &amp; DIGITAL BRANDS COLLABORATED WITH
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {CLIENT_BRANDS.map((brand) => (
              <div
                key={brand}
                className="flex items-center justify-center rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 font-display text-xl tracking-[0.18em] text-zinc-400 transition-colors hover:border-[#FF2E88]/40 hover:text-white"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
