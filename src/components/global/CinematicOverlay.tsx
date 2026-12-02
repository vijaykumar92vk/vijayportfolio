"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useWorld } from "@/context/WorldContext";

export function CinematicOverlay() {
  const pathname = usePathname();
  const { mode } = useWorld();
  const spotlightRef = useRef<HTMLDivElement>(null);
  const grainCanvasRef = useRef<HTMLCanvasElement>(null);
  const isGatewayOrDev = pathname === "/" || pathname === "/dev";

  // Follow-mouse spotlight radial gradient (enabled on Creator world only)
  useEffect(() => {
    if (isGatewayOrDev) return;
    const el = spotlightRef.current;
    if (!el) return;

    const handleMove = (e: PointerEvent) => {
      el.style.setProperty("--mx", `${e.clientX}px`);
      el.style.setProperty("--my", `${e.clientY}px`);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [isGatewayOrDev]);

  // Procedural subtle film grain tile (Creator world cinema texture only)
  useEffect(() => {
    if (isGatewayOrDev) return;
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
  }, [isGatewayOrDev]);

  if (isGatewayOrDev) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle neutral follow-mouse ambient light */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(520px circle at var(--mx, 50%) var(--my, 35%), rgba(255, 255, 255, 0.025), transparent 70%)",
        }}
      />

      {/* Film grain canvas texture */}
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
