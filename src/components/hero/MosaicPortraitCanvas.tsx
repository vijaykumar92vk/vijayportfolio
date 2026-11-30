"use client";

import React, { useEffect, useRef } from "react";

interface MosaicPortraitCanvasProps {
  ready: boolean;
  warpActive: boolean;
  hoverRealm: "dev" | "creator" | null;
}

interface MosaicTile {
  nx: number;
  ny: number;
  sx: number;
  sy: number;
  sz: number;
  wx: number;
  wy: number;
  wz: number;
  r: number;
  g: number;
  b: number;
  lum: number;
  sizeFactor: number;
  delay: number;
  phase: number;
  shimmerSpeed: number;
  isCardTile: boolean;
  cardBg: string;
  cardFg: string;
  cardPattern: 0 | 1 | 2;
}

interface StarSpeck {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  phase: number;
}

// Curated crisp micro-thumbnail card palettes matching the close-up reference mosaic
const MICRO_CARDS: [string, string][] = [
  ["#FFFFFF", "#18181B"],
  ["#5B7CFA", "#E0E7FF"],
  ["#9B7BFF", "#F5F3FF"],
  ["#38BDF8", "#0C4A6E"],
  ["#F472B6", "#FDF2F8"],
  ["#FBBF24", "#18181B"],
  ["#4ADE80", "#052E16"],
  ["#E4E4E7", "#27272A"],
  ["#A78BFA", "#1E1B4B"],
];

function easeOutQuint(t: number) {
  return 1 - Math.pow(1 - t, 5);
}

/**
 * Draws a sleek monochrome 3D architectural square-grid corridor moving smoothly
 * inward into the screen (inspired by the NULL SIGNAL tunnel reference), then
 * layers a soft radial depth-fog pocket behind the center portrait so foreground
 * elements and portrait tiles remain razor-sharp and undisturbed.
 */
function drawSquareGridCorridor(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  elapsedSec: number,
  tunnelPhase: number,
  pointerX: number,
  pointerY: number,
  realmLean: number,
  portraitCenterX: number,
  portraitCenterY: number,
  portraitSize: number,
  reducedMotion: boolean
) {
  const isCompact = width < 768;
  const roomW = isCompact ? 0.9 : 1.2;
  const roomH = isCompact ? 1.05 : 0.84;
  const zMin = 0.24;
  const zMax = 7.4;
  const focal = Math.min(width, height) * (isCompact ? 0.56 : 0.64);

  // Vanishing point gently shifts with pointer + hovered realm
  const vpX =
    width * 0.5 + pointerX * width * 0.042 + realmLean * width * 0.32;
  const vpY =
    (isCompact ? height * 0.35 : height * 0.43) + pointerY * height * 0.032;

  // Subtle architectural curve sway deep in the corridor (like reference)
  const bendAmpX = reducedMotion ? 0.008 : Math.sin(elapsedSec * 0.36) * 0.015;
  const bendAmpY = reducedMotion ? 0.004 : Math.cos(elapsedSec * 0.29) * 0.009;

  const project = (rx: number, ry: number, z: number): [number, number] => {
    const zCurve = Math.max(0, z - zMin);
    const bx = bendAmpX * zCurve * zCurve;
    const by = bendAmpY * zCurve * zCurve;
    return [vpX + ((rx + bx) / z) * focal, vpY + ((ry + by) / z) * focal];
  };

  ctx.save();
  ctx.lineWidth = 1;

  // 1) Longitudinal wall grid lines matched to 1:1 square cell pitch on all 4 walls
  const divX = isCompact ? 6 : 8; // cell width ~ 0.30
  const divY = isCompact ? 7 : 6; // cell height ~ 0.28
  const depthSamples = 16;

  const drawWallLine = (rx: number, ry: number, isCorner: boolean) => {
    for (let s = 0; s < depthSamples; s++) {
      const t0 = s / depthSamples;
      const t1 = (s + 1) / depthSamples;
      const z0 = zMin * Math.pow(zMax / zMin, t0);
      const z1 = zMin * Math.pow(zMax / zMin, t1);

      const fade = Math.pow(1 - t0, 1.5);
      const alpha = (isCorner ? 0.24 : 0.14) * fade;
      if (alpha < 0.006) break;

      const [x0, y0] = project(rx, ry, z0);
      const [x1, y1] = project(rx, ry, z1);

      ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    }
  };

  // Floor & Ceiling longitudinal lines
  for (let i = 0; i <= divX; i++) {
    const u = -1 + (2 * i) / divX;
    const isCorner = i === 0 || i === divX;
    drawWallLine(u * roomW, -roomH, isCorner);
    drawWallLine(u * roomW, roomH, isCorner);
  }
  // Left & Right Wall longitudinal lines (excluding corners already drawn)
  for (let j = 1; j < divY; j++) {
    const v = -1 + (2 * j) / divY;
    drawWallLine(-roomW, v * roomH, false);
    drawWallLine(roomW, v * roomH, false);
  }

  // 2) Transverse square corridor rings (Δz ≈ 0.30 -> true 1:1 square cells!) moving INWARD
  const ringCount = 24;
  const spacing = (zMax - zMin) / ringCount;
  const phaseFrac = ((tunnelPhase % 1) + 1) % 1;

  for (let k = -1; k < ringCount; k++) {
    const z = zMin + (k + phaseFrac) * spacing;
    if (z <= 0.14 || z > zMax) continue;

    const normDepth = Math.max(0, Math.min(1, (z - zMin) / (zMax - zMin)));
    const nearFade = Math.min(1, (z - 0.14) / 0.18);
    const farFade = Math.pow(1 - normDepth, 1.45);
    const alpha = 0.22 * nearFade * farFade;
    if (alpha < 0.008) continue;

    const [tlx, tly] = project(-roomW, -roomH, z);
    const [trx, try_] = project(roomW, -roomH, z);
    const [brx, bry] = project(roomW, roomH, z);
    const [blx, bly] = project(-roomW, roomH, z);

    ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(tlx, tly);
    ctx.lineTo(trx, try_);
    ctx.lineTo(brx, bry);
    ctx.lineTo(blx, bly);
    ctx.closePath();
    ctx.stroke();
  }

  // 3) Soft deep abyss fog at vanishing core + portrait isolation shield
  // Ensures Vijay's mosaic portrait & signature never compete with background grid lines
  const shieldRadius = Math.max(portraitSize * 0.68, Math.min(width, height) * 0.34);
  const shield = ctx.createRadialGradient(
    portraitCenterX,
    portraitCenterY,
    shieldRadius * 0.08,
    portraitCenterX,
    portraitCenterY,
    shieldRadius
  );
  shield.addColorStop(0, "rgba(5, 5, 5, 0.94)");
  shield.addColorStop(0.54, "rgba(5, 5, 5, 0.78)");
  shield.addColorStop(0.82, "rgba(5, 5, 5, 0.30)");
  shield.addColorStop(1, "rgba(5, 5, 5, 0)");

  ctx.fillStyle = shield;
  ctx.fillRect(0, 0, width, height);

  ctx.restore();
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
    let tunnelPhase = 0;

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
      stars = Array.from({ length: 85 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.2 + 0.5,
        alpha: Math.random() * 0.26 + 0.06,
        speed: Math.random() * 1.3 + 0.35,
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

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.src = "/images/vijay-portrait-cutout.png";

    img.onload = () => {
      const sampleCols = 70;
      const sampleRows = 70;
      const off = document.createElement("canvas");
      off.width = sampleCols;
      off.height = sampleRows;
      const offCtx = off.getContext("2d");
      if (!offCtx) return;

      offCtx.drawImage(img, 0, 0, sampleCols, sampleRows);
      const imgData = offCtx.getImageData(0, 0, sampleCols, sampleRows).data;

      const parsed: MosaicTile[] = [];
      let seed = 922026;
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
          const rawLum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

          const sculptedLum = Math.pow(Math.max(0, Math.min(1, rawLum)), 1.18);

          const radial = Math.hypot(nx * 1.12, (ny + 0.05) * 0.94);
          if (ny > 0.25 && rand() < (ny - 0.25) * 2.2) continue;
          if (radial > 0.44 && rand() < (radial - 0.44) * 2.3) continue;
          if (sculptedLum < 0.04 && rand() < 0.45) continue;

          const baseTone = Math.max(
            24,
            Math.min(252, Math.round(sculptedLum * 245 + 10))
          );
          const fr = Math.min(255, Math.round(baseTone * 0.8 + r * 0.2));
          const fg = Math.min(255, Math.round(baseTone * 0.8 + g * 0.2));
          const fb = Math.min(255, Math.round(baseTone * 0.82 + b * 0.18));

          const isCardTile = sculptedLum > 0.24 && rand() < 0.34;
          const [cardBg, cardFg] =
            MICRO_CARDS[Math.floor(rand() * MICRO_CARDS.length)];
          const cardPattern = Math.floor(rand() * 3) as 0 | 1 | 2;

          const angle = rand() * Math.PI * 2;
          const spread = 0.45 + rand() * 1.3;
          const sx = Math.cos(angle) * spread;
          const sy = Math.sin(angle) * spread * 0.9;
          const sz = (rand() - 0.25) * 980;

          const outAngle = Math.atan2(ny, nx) + (rand() - 0.5) * 0.6;
          const outDist = 0.7 + rand() * 1.4;
          const wx = nx + Math.cos(outAngle) * outDist;
          const wy = ny + Math.sin(outAngle) * outDist;
          const wz = -460 - rand() * 520;

          const distFromCenter = Math.hypot(nx, ny + 0.05);
          const delay = Math.min(0.62, distFromCenter * 0.68 + rand() * 0.26);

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
            lum: sculptedLum,
            sizeFactor: 0.32 + sculptedLum * 0.48,
            delay,
            phase: rand() * Math.PI * 2,
            shimmerSpeed: 0.65 + rand() * 1.5,
            isCardTile,
            cardBg,
            cardFg,
            cardPattern,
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

      // Pure obsidian base
      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, width, height);

      const pEase = 1 - Math.exp(-8 * dt);
      pointer.cx += (pointer.tx - pointer.cx) * pEase;
      pointer.cy += (pointer.ty - pointer.cy) * pEase;

      const targetWarp = propsRef.current.warpActive ? 1 : 0;
      propsRef.current.warpProgress +=
        (targetWarp - propsRef.current.warpProgress) * (1 - Math.exp(-6.5 * dt));

      const flyProgress = reducedMotion ? 0 : propsRef.current.warpProgress;

      // Advance inward square-grid corridor continuously into the screen
      if (!reducedMotion) {
        tunnelPhase += dt * (0.62 + flyProgress * 4.2);
      }

      const isCompact = width < 768;
      const portraitSize = isCompact
        ? Math.min(width * 0.86, height * 0.48, 390)
        : Math.min(width * 0.54, height * 0.66, 560);
      const centerX = width * 0.5;
      const centerY = isCompact ? height * 0.34 : height * 0.42;

      const realmLean =
        propsRef.current.hoverRealm === "dev"
          ? -0.08
          : propsRef.current.hoverRealm === "creator"
          ? 0.08
          : 0;

      // Layer 1: Moving 3D Square-Grid Corridor + center depth-fog shield
      drawSquareGridCorridor(
        ctx,
        width,
        height,
        elapsedSec,
        tunnelPhase,
        pointer.cx,
        pointer.cy,
        realmLean,
        centerX,
        centerY,
        portraitSize,
        reducedMotion
      );

      // Layer 2: Subtle faint dust stars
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

      const startMs = propsRef.current.startTime || now;
      const assemblyElapsed = reducedMotion
        ? 5
        : Math.max(0, (now - startMs) / 1000);

      const baseCell = portraitSize / 70;
      const focal = 760;

      const rotY = pointer.cx * 0.13 + realmLean;
      const rotX = -pointer.cy * 0.08;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Layer 3: Foreground 3D Mosaic Portrait of Vijay
      for (let i = 0; i < tiles.length; i++) {
        const t = tiles[i];

        const rawT = Math.max(0, Math.min(1, (assemblyElapsed - t.delay) / 1.7));
        const assemble = easeOutQuint(rawT);

        let x = (t.sx + (t.nx - t.sx) * assemble) * portraitSize;
        let y = (t.sy + (t.ny - t.sy) * assemble) * portraitSize;
        let z = t.sz * (1 - assemble);

        if (!reducedMotion && assemble > 0.85) {
          z += Math.sin(elapsedSec * t.shimmerSpeed + t.phase) * 6.5;
        }

        if (flyProgress > 0.002) {
          const fp = flyProgress * flyProgress;
          x += (t.wx * portraitSize - x) * fp * 1.25;
          y += (t.wy * portraitSize - y) * fp * 1.25;
          z += t.wz * fp;
        }

        const rx = x * cosY - z * sinY;
        const rz1 = x * sinY + z * cosY;
        const ry = y * cosX - rz1 * sinX;
        const rz = y * sinX + rz1 * cosX;

        const denom = focal + rz;
        if (denom < 45) continue;
        const persp = focal / denom;

        let screenX = centerX + rx * persp;
        let screenY = centerY + ry * persp;

        if (pointer.active && assemble > 0.9 && flyProgress < 0.2) {
          const dx = screenX - pointer.px;
          const dy = screenY - pointer.py;
          const dist = Math.hypot(dx, dy);
          if (dist < 90 && dist > 1) {
            const push = (1 - dist / 90) * 9;
            screenX += (dx / dist) * push;
            screenY += (dy / dist) * push;
          }
        }

        const size = baseCell * t.sizeFactor * persp * (1 + flyProgress * 1.4);
        if (
          screenX + size < 0 ||
          screenX - size > width ||
          screenY + size < 0 ||
          screenY - size > height
        ) {
          continue;
        }

        const shimmer =
          0.88 + 0.12 * Math.sin(elapsedSec * t.shimmerSpeed + t.phase);
        const fadeOut = Math.max(0, 1 - flyProgress * 0.88);
        const alpha = Math.min(1, assemble * 1.35) * shimmer * fadeOut;
        if (alpha <= 0.02) continue;

        const half = size * 0.5;
        const px = screenX - half;
        const py = screenY - half;

        if (t.isCardTile && size >= 3.2) {
          ctx.globalAlpha = alpha * (0.48 + t.lum * 0.5);
          ctx.fillStyle = t.cardBg;
          ctx.fillRect(px, py, size, size);

          if (size >= 4.4) {
            ctx.fillStyle = t.cardFg;
            if (t.cardPattern === 0) {
              ctx.fillRect(px + size * 0.22, py + size * 0.26, size * 0.56, size * 0.18);
              ctx.fillRect(px + size * 0.22, py + size * 0.56, size * 0.36, size * 0.16);
            } else if (t.cardPattern === 1) {
              ctx.fillRect(px + size * 0.28, py + size * 0.28, size * 0.44, size * 0.44);
            } else {
              ctx.fillRect(px + size * 0.18, py + size * 0.62, size * 0.64, size * 0.2);
            }
          }
          ctx.globalAlpha = 1;
        } else {
          ctx.fillStyle = `rgba(${t.r}, ${t.g}, ${t.b}, ${alpha.toFixed(3)})`;
          ctx.fillRect(px, py, size, size);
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
      aria-label="Interactive 3D mosaic portrait of Vijay Kumar inside an animated square-grid corridor"
      className="absolute inset-0 h-full w-full"
    />
  );
}
