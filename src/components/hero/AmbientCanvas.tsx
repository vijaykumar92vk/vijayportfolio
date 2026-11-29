"use client";

import React, { useEffect, useRef } from "react";

interface AmbientCanvasProps {
  hoverSide: "dev" | "creator" | null;
  activeMode: "dev" | "creator";
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  side: "dev" | "creator";
  alpha: number;
}

export function AmbientCanvas({ hoverSide, activeMode }: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({
    hoverSide,
    activeMode,
    mx: -9999,
    my: -9999,
  });

  useEffect(() => {
    stateRef.current.hoverSide = hoverSide;
    stateRef.current.activeMode = activeMode;
  }, [hoverSide, activeMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let rafId = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(82, Math.max(36, Math.floor((width * height) / 18000)));
      particles = Array.from({ length: count }, (_, i) => {
        const isDev = i % 2 === 0;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          r: Math.random() * 2 + 1.1,
          side: isDev ? "dev" : "creator",
          alpha: Math.random() * 0.45 + 0.25,
        };
      });
    };

    resize();
    window.addEventListener("resize", resize);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      stateRef.current.mx = e.clientX - rect.left;
      stateRef.current.my = e.clientY - rect.top;
    };

    const onPointerLeave = () => {
      stateRef.current.mx = -9999;
      stateRef.current.my = -9999;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const { mx, my, hoverSide: hs, activeMode: am } = stateRef.current;
      const splitRatio =
        hs === "dev" ? 0.62 : hs === "creator" ? 0.38 : 0.5;
      const splitX = width * splitRatio;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Subtle mouse magnetic repulsion
        const dx = p.x - mx;
        const dy = p.y - my;
        const dist = Math.hypot(dx, dy);
        if (dist < 140 && dist > 1) {
          const force = (1 - dist / 140) * 0.35;
          p.x += (dx / dist) * force * 4;
          p.y += (dy / dist) * force * 4;
        }

        const isLeft = p.x < splitX;
        const color = isLeft
          ? am === "dev" || hs === "dev"
            ? "204, 255, 0"
            : "0, 229, 255"
          : am === "creator" || hs === "creator"
          ? "255, 46, 136"
          : "255, 107, 53";

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${p.alpha})`;
        ctx.fill();

        // Connect neighboring particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 118) {
            const lineAlpha = (1 - d / 118) * 0.14;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${color}, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
    />
  );
}
