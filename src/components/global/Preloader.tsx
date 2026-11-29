"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useWorld } from "@/context/WorldContext";

export function Preloader() {
  const { setPreloaderDone } = useWorld();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Respect reduced motion or repeat visits in same session
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      setVisible(false);
      setPreloaderDone(true);
      return;
    }

    let rafId = 0;
    const duration = 1250;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth ease-out curve
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setVisible(false);
          setPreloaderDone(true);
        }, 260);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [setPreloaderDone]);

  const handleSkip = () => {
    setVisible(false);
    setPreloaderDone(true);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            opacity: 0.95,
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] text-white"
        >
          {/* Split gradient ambient glow */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -left-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#CCFF00]/10 blur-[130px]" />
            <div className="absolute -right-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#FF2E88]/12 blur-[130px]" />
          </div>

          {/* Animated VK Monogram Signature SVG */}
          <div className="relative flex flex-col items-center gap-8">
            <svg
              viewBox="0 0 220 110"
              className="h-24 w-48 overflow-visible"
              fill="none"
              aria-label="VK Monogram"
            >
              <defs>
                <linearGradient
                  id="vkStrokeGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#CCFF00" />
                  <stop offset="48%" stopColor="#00E5FF" />
                  <stop offset="72%" stopColor="#FF2E88" />
                  <stop offset="100%" stopColor="#FF6B35" />
                </linearGradient>
              </defs>

              {/* Outer bracket frame */}
              <motion.path
                d="M 24 14 L 10 14 L 10 96 L 24 96"
                stroke="#CCFF00"
                strokeWidth="2.2"
                strokeLinecap="square"
                pathLength={1}
                strokeDasharray="1"
                initial={{ strokeDashoffset: 1, opacity: 0 }}
                animate={{ strokeDashoffset: 0, opacity: 0.85 }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
              />
              <motion.path
                d="M 196 14 L 210 14 L 210 96 L 196 96"
                stroke="#FF2E88"
                strokeWidth="2.2"
                strokeLinecap="square"
                pathLength={1}
                strokeDasharray="1"
                initial={{ strokeDashoffset: 1, opacity: 0 }}
                animate={{ strokeDashoffset: 0, opacity: 0.85 }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
              />

              {/* V stroke */}
              <motion.path
                d="M 42 22 L 76 88 L 110 22"
                stroke="url(#vkStrokeGrad)"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray="1"
                initial={{ strokeDashoffset: 1 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* K vertical + legs */}
              <motion.path
                d="M 126 22 L 126 88 M 174 22 L 130 56 L 178 88"
                stroke="url(#vkStrokeGrad)"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray="1"
                initial={{ strokeDashoffset: 1 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </svg>

            {/* Dual-world label & counter */}
            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-400">
                <span className="text-[#CCFF00]">BUILD</span>
                <span className="h-1 w-1 rounded-full bg-zinc-600" />
                <span>TWO WORLDS</span>
                <span className="h-1 w-1 rounded-full bg-zinc-600" />
                <span className="text-[#FF2E88]">CREATE</span>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="font-display text-6xl tracking-wider text-white tabular-nums">
                  {String(progress).padStart(3, "0")}
                </span>
                <span className="font-mono text-sm text-zinc-500">%</span>
              </div>

              {/* Progress bar */}
              <div className="h-[2px] w-56 overflow-hidden rounded-full bg-zinc-800">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#CCFF00] via-[#00E5FF] to-[#FF2E88]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="absolute bottom-8 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500 transition-colors hover:text-white"
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
