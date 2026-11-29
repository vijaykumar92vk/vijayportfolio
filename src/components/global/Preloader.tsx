"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useWorld } from "@/context/WorldContext";

export function Preloader() {
  const { setPreloaderDone } = useWorld();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      setVisible(false);
      setPreloaderDone(true);
      return;
    }

    let rafId = 0;
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setVisible(false);
          setPreloaderDone(true);
        }, 180);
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
            opacity: 0,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] text-white"
        >
          <div className="relative flex flex-col items-center gap-6">
            {/* Clean monochrome VK monogram matching reference intro */}
            <svg
              viewBox="0 0 180 96"
              className="h-16 w-32 overflow-visible"
              fill="none"
              aria-label="VK Monogram"
            >
              <motion.path
                d="M 28 18 L 62 78 L 96 18"
                stroke="#FFFFFF"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray="1"
                initial={{ strokeDashoffset: 1 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M 110 18 L 110 78 M 152 18 L 114 49 L 156 78"
                stroke="#FFFFFF"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray="1"
                initial={{ strokeDashoffset: 1 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </svg>

            <div className="flex flex-col items-center gap-2">
              <span className="font-mono text-xs tracking-[0.32em] text-zinc-400 tabular-nums">
                {String(progress).padStart(3, "0")}%
              </span>
              <div className="h-[1px] w-36 overflow-hidden bg-white/15">
                <div
                  className="h-full bg-white transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="absolute bottom-8 font-mono text-[10px] uppercase tracking-[0.26em] text-zinc-600 transition-colors hover:text-zinc-300"
          >
            Skip →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
