"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useMotionValue } from "framer-motion";
import {
  FlaskConical,
  Terminal as TerminalIcon,
  Sliders,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import { useWorld } from "@/context/WorldContext";
import { Magnetic } from "@/components/ui/Magnetic";
import { cn } from "@/lib/utils";

/* 1. Interactive Flow-Field Shader Canvas Toy */
function ShaderFlowToy() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [speed, setSpeed] = useState(1.2);
  const [palette, setPalette] = useState<"lime" | "cyan" | "dual">("dual");
  const configRef = useRef({ speed, palette, mx: -999, my: -999 });

  useEffect(() => {
    configRef.current.speed = speed;
    configRef.current.palette = palette;
  }, [speed, palette]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const w = 520;
    const h = 280;
    canvas.width = w;
    canvas.height = h;

    const nodes = Array.from({ length: 90 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: 0,
      vy: 0,
      huePick: Math.random() > 0.5,
    }));

    let t = 0;

    const loop = () => {
      t += 0.014 * configRef.current.speed;
      ctx.fillStyle = "rgba(5, 7, 9, 0.16)";
      ctx.fillRect(0, 0, w, h);

      const { mx, my, palette: pal, speed: spd } = configRef.current;

      for (const n of nodes) {
        const angle =
          Math.sin(n.x * 0.015 + t) * Math.cos(n.y * 0.015 - t) * Math.PI * 2;
        n.vx = Math.cos(angle) * 1.4 * spd;
        n.vy = Math.sin(angle) * 1.4 * spd;

        const dx = n.x - mx;
        const dy = n.y - my;
        const dist = Math.hypot(dx, dy);
        if (dist < 85 && dist > 1) {
          n.vx += (dx / dist) * 2.8;
          n.vy += (dy / dist) * 2.8;
        }

        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0) n.x = w;
        if (n.x > w) n.x = 0;
        if (n.y < 0) n.y = h;
        if (n.y > h) n.y = 0;

        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle =
          pal === "lime"
            ? "#CCFF00"
            : pal === "cyan"
            ? "#00E5FF"
            : n.huePick
            ? "#CCFF00"
            : "#00E5FF";
        ctx.fill();
      }

      rafId = requestAnimationFrame(loop);
    };

    ctx.fillStyle = "#050709";
    ctx.fillRect(0, 0, w, h);
    rafId = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#050709]">
        <canvas
          ref={canvasRef}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            configRef.current.mx =
              ((e.clientX - rect.left) / rect.width) * 520;
            configRef.current.my =
              ((e.clientY - rect.top) / rect.height) * 280;
          }}
          onMouseLeave={() => {
            configRef.current.mx = -999;
            configRef.current.my = -999;
          }}
          className="h-64 w-full cursor-crosshair object-cover"
        />
        <span className="pointer-events-none absolute left-3 top-3 rounded-md bg-black/70 px-2 py-1 font-mono text-[10px] text-zinc-300">
          MOVE CURSOR TO REPEL FIELD
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-black/50 p-3">
        <label className="flex items-center gap-3 font-mono text-xs text-zinc-400">
          <span>VELOCITY</span>
          <input
            type="range"
            min={0.4}
            max={2.6}
            step={0.1}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-28 accent-[#CCFF00]"
          />
          <span className="text-white">{speed.toFixed(1)}x</span>
        </label>

        <div className="flex items-center gap-1.5">
          {(["lime", "cyan", "dual"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPalette(p)}
              className={cn(
                "rounded-lg px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors",
                palette === p
                  ? "bg-[#CCFF00] font-bold text-black"
                  : "bg-white/5 text-zinc-400 hover:text-white"
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 2. Micro-Interactions & Spring Physics Showcase */
function MicroInteractionsToy() {
  const { playSfx } = useWorld();
  const [scrambleText, setScrambleText] = useState("DEPLOY_SYSTEM");
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const runScramble = () => {
    playSfx("click");
    const target = "SHIPPED_AT_60FPS";
    const chars = "!<>-_\\/[]{}—=+*^?#01";
    let frame = 0;
    const interval = window.setInterval(() => {
      setScrambleText(
        target
          .split("")
          .map((ch, idx) =>
            idx < frame
              ? ch
              : chars[Math.floor(Math.random() * chars.length)]
          )
          .join("")
      );
      frame += 1;
      if (frame > target.length) {
        window.clearInterval(interval);
        window.setTimeout(() => setScrambleText("DEPLOY_SYSTEM"), 1600);
      }
    }, 32);
  };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {/* Spring Draggable Physics Box */}
      <div
        ref={containerRef}
        className="relative flex h-64 flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#050709] p-4"
      >
        <span className="absolute left-3 top-3 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
          DRAG SPRING ELASTICITY
        </span>
        <motion.div
          drag
          dragConstraints={containerRef}
          dragElastic={0.45}
          dragSnapToOrigin
          style={{ x: dragX, y: dragY }}
          onDrag={() =>
            setCoords({
              x: Math.round(dragX.get()),
              y: Math.round(dragY.get()),
            })
          }
          onDragEnd={() => setCoords({ x: 0, y: 0 })}
          whileTap={{ scale: 0.93 }}
          data-cursor="drag"
          data-cursor-text="PULL"
          className="flex h-24 w-24 cursor-grab items-center justify-center rounded-2xl border border-[#00E5FF]/60 bg-gradient-to-br from-[#00E5FF]/20 to-[#CCFF00]/20 font-mono text-xs font-bold text-white shadow-cyan-glow active:cursor-grabbing"
        >
          PULL ME
        </motion.div>
        <span className="absolute bottom-3 font-mono text-[10px] text-[#00E5FF]">
          Δx: {coords.x}px · Δy: {coords.y}px
        </span>
      </div>

      {/* Scramble Cipher + Magnetic Pull Buttons */}
      <div className="flex h-64 flex-col items-center justify-center gap-5 rounded-2xl border border-white/10 bg-[#050709] p-5">
        <Magnetic strength={0.35}>
          <button
            type="button"
            onClick={runScramble}
            className="rounded-xl border border-[#CCFF00]/50 bg-[#CCFF00]/10 px-5 py-3 font-mono text-xs font-bold tracking-widest text-[#CCFF00] transition-all hover:bg-[#CCFF00] hover:text-black hover:shadow-dev-glow"
          >
            {scrambleText}
          </button>
        </Magnetic>

        <Magnetic strength={0.38}>
          <button
            type="button"
            onClick={() => playSfx("switchDev")}
            className="group relative overflow-hidden rounded-full border border-white/15 bg-white/5 px-6 py-2.5 font-mono text-xs text-white transition-all hover:border-[#00E5FF]"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-[#00E5FF]" />
              Magnetic Gravity Pull
            </span>
          </button>
        </Magnetic>

        <p className="text-center font-mono text-[10px] text-zinc-500">
          Hover & click to test kinetic cipher + spring attraction
        </p>
      </div>
    </div>
  );
}

/* 3. Interactive CLI Terminal Sandbox */
function TerminalToy() {
  const router = useRouter();
  const { setMode, triggerKonami, playSfx } = useWorld();
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<{ type: "cmd" | "out"; text: string }[]>([
    {
      type: "out",
      text: "VijayOS v2.6 — Type 'help' to list interactive commands.",
    },
  ]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    playSfx("click");

    if (cmd === "clear") {
      setLines([]);
      return;
    }

    let response = `Command not found: '${cmd}'. Try 'help'.`;

    if (cmd === "help") {
      response =
        "Commands: whoami | education | stack | projects | exploring | mode create | konami | clear";
    } else if (cmd === "whoami") {
      response =
        "Vijay Kumar G — 2nd-Year B.Tech CSE (AI & ML) Student · Aspiring Dev & Creative Technologist";
    } else if (cmd === "education") {
      response =
        "B.Tech CSE (AI & ML), 2nd Year — NIAT in collaboration with Yenepoya, Mangalore";
    } else if (cmd === "stack") {
      response =
        "Proficient: HTML5, CSS3 · Working: JS, React, Python, SQLite, Git · Learning: C++/DSA, Node, Express · Exploring: Remotion, AI/ML";
    } else if (cmd === "projects") {
      response =
        "1. CCBP Full-Stack Practice (Ongoing)  2. Remotion Programmatic Video (Experimental)  3. AI Editing Automation (Ongoing)";
    } else if (cmd === "exploring") {
      response =
        "MERN full-stack apps · C++ DSA · Practical AI/ML · Remotion programmatic video · Automated editing pipelines";
    } else if (cmd === "mode create") {
      response = "Switching reality matrix -> /create (Content World)...";
      window.setTimeout(() => {
        setMode("creator");
        router.push("/create");
      }, 450);
    } else if (cmd === "konami") {
      response = "Launching Overdrive Confetti Protocol!";
      triggerKonami();
    }

    setLines((prev) => [
      ...prev.slice(-8),
      { type: "cmd", text: `vijay@build:~$ ${raw}` },
      { type: "out", text: response },
    ]);
  };

  return (
    <div className="flex h-72 flex-col justify-between rounded-2xl border border-white/10 bg-[#050709] p-4 font-mono text-xs">
      <div className="space-y-1.5 overflow-y-auto pr-1">
        {lines.map((l, i) => (
          <div
            key={i}
            className={
              l.type === "cmd" ? "text-[#CCFF00]" : "text-zinc-300"
            }
          >
            {l.text}
          </div>
        ))}
      </div>

      <div className="space-y-2.5 border-t border-white/10 pt-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            "whoami",
            "education",
            "stack",
            "projects",
            "exploring",
            "mode create",
          ].map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => runCommand(chip)}
                className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-zinc-400 transition-colors hover:border-[#CCFF00]/40 hover:text-[#CCFF00]"
              >
                {chip}
              </button>
            )
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
            setInput("");
          }}
          className="flex items-center gap-2"
        >
          <span className="text-[#00E5FF]">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type command (e.g. help, stack, mode create)..."
            className="w-full bg-transparent text-white placeholder:text-zinc-600 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setLines([{ type: "out", text: "Terminal reset." }])}
            aria-label="Reset terminal"
            className="text-zinc-500 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}

export function LabSection() {
  const { playSfx } = useWorld();
  const [activeTab, setActiveTab] = useState<"shader" | "motion" | "terminal">(
    "shader"
  );

  const tabs = [
    { id: "shader" as const, label: "Flow Field Canvas", icon: Sliders },
    { id: "motion" as const, label: "Spring & Cipher UI", icon: Sparkles },
    { id: "terminal" as const, label: "CLI Sandbox", icon: TerminalIcon },
  ];

  return (
    <section id="dev-lab" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#00E5FF]">
              <FlaskConical className="h-4 w-4" />
              04 // INTERACTIVE LAB
            </span>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Playable code{" "}
              <span className="text-[#CCFF00]">experiments.</span>
            </h2>
          </div>

          {/* Tab pills */}
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playSfx("click");
                    setActiveTab(tab.id);
                  }}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 font-mono text-xs transition-all",
                    active
                      ? "border-[#CCFF00] bg-[#CCFF00] font-bold text-black shadow-dev-glow"
                      : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#0A0D0F]/90 p-5 sm:p-7">
          {activeTab === "shader" && <ShaderFlowToy />}
          {activeTab === "motion" && <MicroInteractionsToy />}
          {activeTab === "terminal" && <TerminalToy />}
        </div>
      </div>
    </section>
  );
}
