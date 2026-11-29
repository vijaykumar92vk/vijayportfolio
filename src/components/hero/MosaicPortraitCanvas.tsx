"use client";

import React, { useEffect, useRef } from "react";

interface MosaicPortraitCanvasProps {
  ready: boolean;
  warpActive: boolean;
  hoverRealm: "dev" | "creator" | null;
}

interface MosaicTile {
  // Normalized target coordinates in portrait space (-0.5..0.5)
  nx: number;
  ny: number;
  // Initial 3D cosmic scatter coordinates
  sx: number;
  sy: number;
  sz: number;
  // Outward Z-tunnel flythrough coordinates
  wx: number;
  wy: number;
  wz: number;
  // Visual attributes
  r: number;
  g: number;
  b: number;
  lum: number;
  sizeFactor: number;
  aspect: number;
  delay: number;
  phase: number;
  shimmerSpeed: number;
  isCardTile: boolean;
  cardAccent: string;
}

interface StarSpeck {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  phase: number;
}

// Curated muted editorial micro-card accents matching the reference mosaic texture
const MICRO_CARD_PALETTE = [
  "#6B8CFF",
  "#9B7BFF",
  "#6CE0F5",
  "#FFB86C",
  "#F472B6",
  "#E4E4E7",
  "#86EFAC",
];

function easeOutQuint(t: number) {
  return 1 - Math.pow(1 - t, 5);
}

export function MosaicPortraitCanvas({
  ready,
  warpActive,
  hoverRealm,
}: MosaicPortraitCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const propsRef = useRef({
    ready,
    warpActive,
    hoverRealm,
    startTime: 0,
    warpProgress: 0,
  });

  useEffect(() => {
    if (ready && propsRef.current.startTime === 0) {
      propsRef.current.startTime = performance.now();
    }
    propsRef.current.ready = ready;
    propsRef.current.warpActive = warpActive;
    propsRef.current.hoverRealm = hoverRealm;
  }, [ready, warpActive, hoverRealm]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let tiles: MosaicTile[] = [];
    let stars: StarSpeck[] = [];
    let loaded = false;

    const pointer = {
      tx: 0,
      ty: 0,
      cx: 0,
      cy: 0,
      px: -9999,
      py: -9999,
      active: false,
    };

    const buildStars = (w: number, h: number) => {
      stars = Array.from({ length: 105 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.3 + 0.5,
        alpha: Math.random() * 0.32 + 0.08,
        speed: Math.random() * 1.4 + 0.4,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars(width, height);
    };

    resize();
    window.addEventListener("resize", resize);

    // Load Vijay's clean cutout portrait and sample into ~2,200 crisp 3D mosaic tiles
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.src = "/images/vijay-portrait-cutout.png";

    img.onload = () => {
      const sampleCols = 86;
      const sampleRows = 86;
      const off = document.createElement("canvas");
      off.width = sampleCols;
      off.height = sampleRows;
      const offCtx = off.getContext("2d");
      if (!offCtx) return;

      offCtx.drawImage(img, 0, 0, sampleCols, sampleRows);
      const imgData = offCtx.getImageData(0, 0, sampleCols, sampleRows).data;

      const parsed: MosaicTile[] = [];

      // Deterministic pseudo-random helper for balanced scatter
      let seed = 92026;
      const rand = () => {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
      };

      for (let row = 0; row < sampleRows; row++) {
        for (let col = 0; col < sampleCols; col++) {
          const i = (row * sampleCols + col) * 4;
          const r = imgData[i];
          const g = imgData[i + 1];
          const b = imgData[i + 2];
          const a = imgData[i + 3];

          if (a < 38) continue;

          const nx = col / (sampleCols - 1) - 0.5;
          const ny = row / (sampleRows - 1) - 0.5;
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

          // Organic dithered edge dissolution along lower shoulders & far outer sides (matches reference)
          const radial = Math.hypot(nx * 1.15, (ny + 0.06) * 0.95);
          if (ny > 0.24 && rand() < (ny - 0.24) * 2.1) continue;
          if (radial > 0.44 && rand() < (radial - 0.44) * 2.4) continue;
          // Skip ultra-dark background-adjacent pixels while preserving deep hair/mustache structure
          if (lum < 0.045 && rand() < 0.55) continue;

          // Stylize color like the reference video:
          // Crisp high-contrast studio silver/ivory preserving facial modeling + subtle curated micro-card flashes
          const gray = Math.min(255, Math.round((r * 0.3 + g * 0.56 + b * 0.14) * 1.12));
          const mixOriginal = 0.24;
          let fr = Math.round(gray * (1 - mixOriginal) + r * mixOriginal);
          let fg = Math.round(gray * (1 - mixOriginal) + g * mixOriginal);
          let fb = Math.round(gray * (1 - mixOriginal) + b * mixOriginal);

          // Boost contrast slightly so eyes, eyebrows, mustache, nose & cheekbones sculpt clearly
          const contrast = 1.18;
          fr = Math.max(18, Math.min(255, Math.round((fr - 128) * contrast + 128)));
          fg = Math.max(18, Math.min(255, Math.round((fg - 128) * contrast + 128)));
          fb = Math.max(18, Math.min(255, Math.round((fb - 128) * contrast + 128)));

          const isCardTile = lum > 0.26 && rand() < 0.19;
          const cardAccent =
            MICRO_CARD_PALETTE[Math.floor(rand() * MICRO_CARD_PALETTE.length)];

          // 3D launch scatter (deep field converging into Vijay's portrait)
          const angle = rand() * Math.PI * 2;
          const spread = 0.45 + rand() * 1.25;
          const sx = Math.cos(angle) * spread;
          const sy = Math.sin(angle) * spread * 0.9;
          const sz = (rand() - 0.25) * 980;

          // 3D fly-through warp target (tiles fly outward past camera)
          const outAngle = Math.atan2(ny, nx) + (rand() - 0.5) * 0.65;
          const outDist = 0.65 + rand() * 1.3;
          const wx = nx + Math.cos(outAngle) * outDist;
          const wy = ny + Math.sin(outAngle) * outDist;
          const wz = -420 - rand() * 520;

          // Center facial features assemble slightly earlier than outer curls/shoulders
          const distFromCenter = Math.hypot(nx, ny + 0.05);
          const delay = Math.min(0.68, distFromCenter * 0.72 + rand() * 0.28);

          parsed.push({
            nx,
            ny,
            sx,
            sy,
            sz,
            wx,
            wy,
            wz,
            r: fr,
            g: fg,
            b: fb,
            lum,
            sizeFactor: 0.42 + lum * 0.56,
            aspect: rand() < 0.35 ? 1.22 : 1.0,
            delay,
            phase: rand() * Math.PI * 2,
            shimmerSpeed: 0.7 + rand() * 1.6,
            isCardTile,
            cardAccent,
          });
        }
      }

      tiles = parsed;
      loaded = true;
      if (propsRef.current.ready && propsRef.current.startTime === 0) {
        propsRef.current.startTime = performance.now();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      pointer.px = x;
      pointer.py = y;
      pointer.tx = (x / Math.max(1, width) - 0.5) * 2;
      pointer.ty = (y / Math.max(1, height) - 0.5) * 2;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
      pointer.active = false;
      pointer.px = -9999;
      pointer.py = -9999;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    let lastFrame = performance.now();

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastFrame) / 1000);
      lastFrame = now;
      const elapsedSec = now * 0.001;

      // Pure deep obsidian background (#050505)
      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, width, height);

      // Subtle drifting cosmic background dust specks
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = 0.55 + 0.45 * Math.sin(elapsedSec * s.speed + s.phase);
        ctx.fillStyle = `rgba(255, 255, 255, ${(s.alpha * twinkle).toFixed(3)})`;
        ctx.fillRect(s.x, s.y, s.r, s.r);
      }

      if (!loaded || tiles.length === 0) {
        rafId = requestAnimationFrame(render);
        return;
      }

      // Smooth pointer parallax easing
      const pEase = 1 - Math.exp(-8 * dt);
      pointer.cx += (pointer.tx - pointer.cx) * pEase;
      pointer.cy += (pointer.ty - pointer.cy) * pEase;

      // Warp progress (from clicking BUILD / CREATE or scrolling down)
      const scrollDispersion = Math.max(
        0,
        Math.min(1, window.scrollY / Math.max(420, height * 0.82))
      );
      const targetWarp = propsRef.current.warpActive ? 1 : 0;
      propsRef.current.warpProgress +=
        (targetWarp - propsRef.current.warpProgress) * (1 - Math.exp(-6 * dt));

      const flyProgress = reducedMotion
        ? 0
        : Math.max(scrollDispersion, propsRef.current.warpProgress);

      // Assembly clock starts right as preloader clears
      const startMs = propsRef.current.startTime || now;
      const assemblyElapsed = reducedMotion
        ? 5
        : Math.max(0, (now - startMs) / 1000);

      // Portrait sizing centered cleanly in hero viewport
      const portraitSize = Math.min(width * 0.72, height * 0.84, 700);
      const centerX = width * 0.5;
      const centerY = height * 0.485;
      const baseCell = portraitSize / 86;
      const focal = 760;

      // Subtle 3D tilt driven by pointer
      const rotY = pointer.cx * 0.14;
      const rotX = -pointer.cy * 0.09;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      for (let i = 0; i < tiles.length; i++) {
        const t = tiles[i];

        // Phase A: Assemble from 3D depth into crisp portrait (0 -> 2.1s)
        const rawT = Math.max(0, Math.min(1, (assemblyElapsed - t.delay) / 1.75));
        const assemble = easeOutQuint(rawT);

        let x = (t.sx + (t.nx - t.sx) * assemble) * portraitSize;
        let y = (t.sy + (t.ny - t.sy) * assemble) * portraitSize;
        let z = t.sz * (1 - assemble);

        // Phase B: Alive subtle depth breathing when assembled
        if (!reducedMotion && assemble > 0.85) {
          z += Math.sin(elapsedSec * t.shimmerSpeed + t.phase) * 7;
        }

        // Phase C: 3D Z-tunnel flythrough when scrolling or entering a world
        if (flyProgress > 0.002) {
          const fp = flyProgress * flyProgress;
          x += (t.wx * portraitSize - x) * fp * 1.15;
          y += (t.wy * portraitSize - y) * fp * 1.15;
          z += t.wz * fp;
        }

        // Apply subtle 3D rotation from mouse parallax
        const rx = x * cosY - z * sinY;
        const rz1 = x * sinY + z * cosY;
        const ry = y * cosX - rz1 * sinX;
        const rz = y * sinX + rz1 * cosX;

        const denom = focal + rz;
        if (denom < 45) continue;
        const persp = focal / denom;

        let screenX = centerX + rx * persp;
        let screenY = centerY + ry * persp;

        // Gentle local mouse repulsion ripple on assembled portrait
        if (pointer.active && assemble > 0.9 && flyProgress < 0.25) {
          const dx = screenX - pointer.px;
          const dy = screenY - pointer.py;
          const dist = Math.hypot(dx, dy);
          if (dist < 96 && dist > 1) {
            const push = (1 - dist / 96) * 10;
            screenX += (dx / dist) * push;
            screenY += (dy / dist) * push;
          }
        }

        const tileW = baseCell * t.sizeFactor * t.aspect * persp;
        const tileH = baseCell * t.sizeFactor * persp;

        if (
          screenX + tileW < 0 ||
          screenX - tileW > width ||
          screenY + tileH < 0 ||
          screenY - tileH > height
        ) {
          continue;
        }

        const shimmer =
          0.86 + 0.14 * Math.sin(elapsedSec * t.shimmerSpeed + t.phase);
        const fadeOut = Math.max(0, 1 - flyProgress * 0.85);
        const alpha = Math.min(1, assemble * 1.35) * shimmer * fadeOut;
        if (alpha <= 0.02) continue;

        if (t.isCardTile) {
          // Subtle curated portfolio micro-card tile matching reference mosaic accents
          ctx.globalAlpha = alpha * (0.42 + t.lum * 0.5);
          ctx.fillStyle = t.cardAccent;
          const cw = tileW * (1 + flyProgress * 1.6);
          const ch = tileH * (1 + flyProgress * 1.6);
          ctx.fillRect(screenX - cw * 0.5, screenY - ch * 0.5, cw, ch);
          ctx.globalAlpha = 1;
        } else {
          ctx.fillStyle = `rgba(${t.r}, ${t.g}, ${t.b}, ${alpha.toFixed(3)})`;
          ctx.fillRect(
            screenX - tileW * 0.5,
            screenY - tileH * 0.5,
            tileW,
            tileH
          );
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D mosaic portrait of Vijay Kumar"
      className="absolute inset-0 h-full w-full"
    />
  );
}
