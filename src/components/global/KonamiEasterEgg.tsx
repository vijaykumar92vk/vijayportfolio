"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Sparkles, X } from "lucide-react";
import { useWorld } from "@/context/WorldContext";

const KONAMI_SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export function KonamiEasterEgg() {
  const { konamiActive, triggerKonami, dismissKonami } = useWorld();
  const bufferRef = useRef<string[]>([]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA")
      ) {
        return;
      }

      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      bufferRef.current = [...bufferRef.current, key].slice(
        -KONAMI_SEQUENCE.length
      );

      const matched = KONAMI_SEQUENCE.every(
        (seqKey, idx) => bufferRef.current[idx] === seqKey
      );

      if (matched) {
        bufferRef.current = [];
        triggerKonami();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [triggerKonami]);

  useEffect(() => {
    if (!konamiActive) return;

    const colors = ["#CCFF00", "#00E5FF", "#FF2E88", "#FF6B35"];
    const fire = () => {
      confetti({
        particleCount: 70,
        angle: 60,
        spread: 62,
        origin: { x: 0.05, y: 0.72 },
        colors,
      });
      confetti({
        particleCount: 70,
        angle: 120,
        spread: 62,
        origin: { x: 0.95, y: 0.72 },
        colors,
      });
    };

    fire();
    const t1 = window.setTimeout(fire, 420);
    const t2 = window.setTimeout(() => dismissKonami(), 7500);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [konamiActive, dismissKonami]);

  return (
    <AnimatePresence>
      {konamiActive && (
        <motion.div
          key="konami-banner"
          initial={{ opacity: 0, y: 36, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.92 }}
          className="fixed bottom-6 left-1/2 z-[98] -translate-x-1/2"
        >
          <div className="flex items-center gap-4 rounded-2xl border border-[#CCFF00]/50 bg-[#0A0A10]/95 px-5 py-3.5 shadow-[0_0_50px_rgba(255,46,136,0.45)] backdrop-blur-xl">
            <Sparkles className="h-5 w-5 text-[#CCFF00]" />
            <div>
              <p className="konami-glitch font-display text-2xl tracking-wider text-white">
                OVERDRIVE MODE UNLOCKED // +30 CREATIVE LIVES
              </p>
              <p className="font-mono text-[11px] text-zinc-400">
                ↑ ↑ ↓ ↓ ← → ← → B A — Dual Worlds Synced at 120FPS
              </p>
            </div>
            <button
              type="button"
              onClick={dismissKonami}
              aria-label="Dismiss easter egg"
              className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
