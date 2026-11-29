"use client";

import React, { useEffect, useRef } from "react";
import { useWorld } from "@/context/WorldContext";

export function CinematicOverlay() {
  const { mode } = useWorld();
  const spotlightRef = useRef<HTMLDivElement>(null);
  const grainCanvasRef = useRef<HTMLCanvasElement>(null);

  // Follow-mouse spotlight radial gradient
  useEffect(() => {
    const el = spotlightRef.current;
    if (!el) return;

    const handleMove = (e: PointerEvent) => {
      el.style.setProperty("--mx", `${e.clientX}px`);
      el.style.setProperty("--my", `${e.clientY}px`);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  // Procedural subtle film grain tile rendered once on canvas
  useEffect(() => {
    const canvas = grainCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = 180;
    canvas.width = size;
    canvas.height = size;
    const imgData = ctx.createImageData(size, size);
    const data = imgData.data;

    for (let i = 0; i < data.length; i += 4) {
      const shade = Math.random() * 255;
      data[i] = shade;
      data[i + 1] = shade;
      data[i + 2] = shade;
      data[i + 3] = 36;
    }
    ctx.putImageData(imgData, 0, 0);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
      {/* Follow-mouse radial spotlight tinted to active world */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            mode === "dev"
              ? "radial-gradient(580px circle at var(--mx, 50%) var(--my, 35%), rgba(204, 255, 0, 0.065), rgba(0, 229, 255, 0.025) 45%, transparent 75%)"
              : "radial-gradient(620px circle at var(--mx, 50%) var(--my, 35%), rgba(255, 46, 136, 0.09), rgba(255, 107, 53, 0.04) 45%, transparent 75%)",
        }}
      />

      {/* Film grain canvas texture tiled via CSS background */}
      <canvas
        ref={grainCanvasRef}
        className="h-full w-full object-cover mix-blend-overlay transition-opacity duration-500"
        style={{
          opacity: mode === "creator" ? 0.55 : 0.24,
        }}
      />
    </div>
  );
}
