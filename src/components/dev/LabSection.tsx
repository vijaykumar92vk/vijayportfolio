"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useMotionValue, useReducedMotion } from "framer-motion";
import {
  Command,
  Pause,
  Play,
  RotateCcw,
  Sliders,
  Sparkles,
  Terminal as TerminalIcon,
} from "lucide-react";
import { useWorld } from "@/context/WorldContext";
import { Magnetic } from "@/components/ui/Magnetic";
import {
  APPLE_EASE,
  BentoSurface,
  Reveal,
} from "@/components/ui/motion";
import { cn } from "@/lib/utils";

/* 1. Interactive Flow-Field Canvas Toy (reduced-motion safe) */
function ShaderFlowToy() {
  const reduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [speed, setSpeed] = useState(1.1);
  const [paused, setPaused] = useState(false);
  const [palette, setPalette] = useState<"lime" | "cyan" | "dual">("dual");
  const configRef = useRef({
    speed,
    palette,
    paused,
    mx: -999,
    my: -999,
  });

  useEffect(() => {
    configRef.current.speed = speed;
    configRef.current.palette = palette;
    configRef.current.paused = paused;
  }, [speed, palette, paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const w = 540;
    const h = 280;
    canvas.width = w;
    canvas.height = h;

    const nodes = Array.from({ length: 92 }, (_, idx) => ({
      x: ((idx * 67) % w) + (idx % 7) * 3,
      y: ((idx * 43) % h) + (idx % 5) * 4,
      vx: 0,
      vy: 0,
      huePick: idx % 2 === 0,
    }));

    let t = 0;

    const drawStaticOrFrame = () => {
      const { mx, my, palette: pal, speed: spd, paused: isPaused } =
        configRef.current;

      if (!isPaused || reduced) {
        t += 0.014 * spd;
        ctx.fillStyle = reduced ? "#06080B" : "rgba(6, 8, 11, 0.16)";
        ctx.fillRect(0, 0, w, h);

        for (const n of nodes) {
          if (!reduced) {
            const angle =
              Math.sin(n.x * 0.015 + t) *
              Math.cos(n.y * 0.015 - t) *
              Math.PI *
              2;
            n.vx = Math.cos(angle) * 1.35 * spd;
            n.vy = Math.sin(angle) * 1.35 * spd;

            const dx = n.x - mx;
            const dy = n.y - my;
            const dist = Math.hypot(dx, dy);
            if (dist < 85 && dist > 1) {
              n.vx += (dx / dist) * 2.6;
              n.vy += (dy / dist) * 2.6;
            }

            n.x += n.vx;
            n.y += n.vy;

            if (n.x < 0) n.x = w;
            if (n.x > w) n.x = 0;
            if (n.y < 0) n.y = h;
            if (n.y > h) n.y = 0;
          }

          ctx.beginPath();
          ctx.arc(n.x, n.y, reduced ? 2.1 : 1.75, 0, Math.PI * 2);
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
      }

      if (!reduced) {
        rafId = requestAnimationFrame(drawStaticOrFrame);
      }
    };

    ctx.fillStyle = "#06080B";
    ctx.fillRect(0, 0, w, h);
    drawStaticOrFrame();

    return () => cancelAnimationFrame(rafId);
  }, [reduced, palette]);

  return (
    <div className="flex flex-col gap-4">
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#06080B]">
        <canvas
          ref={canvasRef}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            configRef.current.mx = ((e.clientX - rect.left) / rect.width) * 540;
            configRef.current.my = ((e.clientY - rect.top) / rect.height) * 280;
          }}
          onMouseLeave={() => {
            configRef.current.mx = -999;
            configRef.current.my = -999;
          }}
          className="h-64 w-full object-cover"
        />
        <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-white/10 bg-black/75 px-3 py-1 font-mono text-[10px] text-zinc-300 backdrop-blur-md">
          {reduced
            ? "Static constellation (Reduced Motion enabled)"
            : "Move pointer to deflect particle flow"}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.07] bg-black/45 px-4 py-3">
        <div className="flex flex-wrap items-center gap-3">
          {!reduced && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume flow canvas" : "Pause flow canvas"}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 font-mono text-[10px] text-white hover:bg-white/10"
            >
              {paused ? (
                <>
                  <Play className="h-3 w-3 text-[#CCFF00]" />
                  Play
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3 text-[#00E5FF]" />
                  Pause
                </>
              )}
            </button>
          )}
          <label className="flex items-center gap-2.5 font-mono text-xs text-zinc-400">
            <span>VELOCITY</span>
            <input
              type="range"
              min={0.4}
              max={2.4}
              step={0.1}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="w-24 accent-[#CCFF00]"
            />
            <span className="text-white tabular-nums">{speed.toFixed(1)}x</span>
          </label>
        </div>

        <div className="flex items-center gap-1.5">
          {(["lime", "cyan", "dual"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPalette(p)}
              className={cn(
                "rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors",
                palette === p
                  ? "bg-[#CCFF00] font-semibold text-black"
                  : "bg-white/[0.05] text-zinc-400 hover:text-white"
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

/* 2. Spring & Cipher Micro-Interactions */
function MicroInteractionsToy() {
  const { playSfx } = useWorld();
  const reduced = useReducedMotion();
  const [scrambleText, setScrambleText] = useState("DEPLOY_BUILD");
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const runScramble = () => {
    playSfx("click");
    const target = "SHIPPED_CLEANLY";
    if (reduced) {
      setScrambleText(target);
      window.setTimeout(() => setScrambleText("DEPLOY_BUILD"), 1400);
      return;
    }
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
        window.setTimeout(() => setScrambleText("DEPLOY_BUILD"), 1600);
      }
    }, 32);
  };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div
        ref={containerRef}
        className="relative flex h-64 flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#06080B] p-4"
      >
        <span className="absolute left-3 top-3 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
          SPRING ELASTICITY
        </span>
        <motion.div
          drag={!reduced}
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
          whileTap={reduced ? undefined : { scale: 0.93 }}
          className="flex h-24 w-24 cursor-grab items-center justify-center rounded-2xl border border-[#CCFF00]/35 bg-[#CCFF00]/10 font-mono text-xs font-semibold text-[#CCFF00] backdrop-blur-md active:cursor-grabbing"
        >
          {reduced ? "SPRING" : "DRAG ME"}
        </motion.div>
        <span className="absolute bottom-3 font-mono text-[10px] text-[#00E5FF] tabular-nums">
          Δx: {coords.x}px · Δy: {coords.y}px
        </span>
      </div>

      <div className="flex h-64 flex-col items-center justify-center gap-5 rounded-2xl border border-white/[0.08] bg-[#06080B] p-5">
        <Magnetic strength={0.3}>
          <button
            type="button"
            onClick={runScramble}
            className="rounded-full border border-white/20 bg-white/[0.05] px-6 py-3 font-mono text-xs font-semibold tracking-widest text-white transition-all hover:border-[#CCFF00] hover:bg-[#CCFF00] hover:text-black"
          >
            {scrambleText}
          </button>
        </Magnetic>

        <Magnetic strength={0.32}>
          <button
            type="button"
            onClick={() => playSfx("switchDev")}
            className="inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/35 bg-[#00E5FF]/10 px-6 py-2.5 font-mono text-xs text-[#00E5FF] transition-colors hover:bg-[#00E5FF] hover:text-black"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Magnetic Pull
          </button>
        </Magnetic>

        <p className="text-center font-mono text-[10px] text-zinc-500">
          Hover &amp; click to test kinetic cipher + spring attraction
        </p>
      </div>
    </div>
  );
}

/* 3. Interactive CLI Terminal Sandbox */
function TerminalToy({
  externalCommand,
  onCommandConsumed,
}: {
  externalCommand: string | null;
  onCommandConsumed: () => void;
}) {
  const router = useRouter();
  const { setMode, triggerKonami, playSfx } = useWorld();
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<{ type: "cmd" | "out"; text: string }[]>([
    {
      type: "out",
      text: "VijayOS v2.6 — Type 'help' or click a command chip below.",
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
      response = "Switching realm -> /create (Content World)...";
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

  useEffect(() => {
    if (externalCommand) {
      runCommand(externalCommand);
      onCommandConsumed();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalCommand]);

  return (
    <div className="flex h-72 flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#06080B] p-5 font-mono text-xs">
      <div className="space-y-1.5 overflow-y-auto pr-1">
        {lines.map((l, i) => (
          <div
            key={i}
            className={l.type === "cmd" ? "text-[#CCFF00]" : "text-zinc-300"}
          >
            {l.text}
          </div>
        ))}
      </div>

      <div className="space-y-2.5 border-t border-white/[0.08] pt-3">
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
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[10px] text-zinc-400 transition-colors hover:border-[#CCFF00]/45 hover:text-white"
            >
              {chip}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
            setInput("");
          }}
          className="flex items-center gap-2"
        >
          <span className="text-[#CCFF00]">$</span>
          <input
            type="text"
            aria-label="Terminal command input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type command (e.g. help, stack, mode create)..."
            className="w-full bg-transparent text-white placeholder:text-zinc-600 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setLines([{ type: "out", text: "Terminal reset." }])}
            aria-label="Reset terminal"
            className="text-zinc-500 transition-colors hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}

export function LabSection() {
  const { playSfx, setCommandOpen, triggerKonami } = useWorld();
  const reduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState<"terminal" | "shader" | "motion">(
    "terminal"
  );
  const [queuedCmd, setQueuedCmd] = useState<string | null>(null);

  const tabs = [
    {
      id: "terminal" as const,
      label: "CLI Sandbox",
      icon: TerminalIcon,
      desc: "Interactive profile shell with live commands & realm switching.",
    },
    {
      id: "shader" as const,
      label: "Flow Canvas",
      icon: Sliders,
      desc: "Real-time HTML5 particle flow field with velocity & palette controls.",
    },
    {
      id: "motion" as const,
      label: "Spring UI",
      icon: Sparkles,
      desc: "Elastic drag physics, kinetic cipher typography, and magnetic pull.",
    },
  ];

  const activeMeta = tabs.find((t) => t.id === activeTab) ?? tabs[0];

  return (
    <section
      id="dev-lab"
      className="relative border-b border-white/[0.07] bg-[#050608] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#CCFF00]">
              04 // INTERACTIVE PLAYGROUND
            </span>
            <h2 className="mt-2.5 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Mini code{" "}
              <span className="text-[#00E5FF]">sandbox.</span>
            </h2>
          </div>

          {/* Sliding Pill Tabs */}
          <div
            role="tablist"
            aria-label="Interactive code lab demos"
            className="inline-flex rounded-full border border-white/[0.09] bg-[#0A0C10] p-1"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    playSfx("click");
                    setActiveTab(tab.id);
                  }}
                  className={cn(
                    "relative z-10 inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-xs transition-colors",
                    active
                      ? "font-semibold text-black"
                      : "text-zinc-400 hover:text-white"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="lab-active-tab"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#CCFF00]"
                    />
                  )}
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Asymmetric Bento Playground Layout (8 + 4) */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          <BentoSurface
            theme="dev"
            hoverLift={false}
            spotlightColor="rgba(0, 229, 255, 0.09)"
            className="p-5 sm:p-7 lg:col-span-8"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: APPLE_EASE }}
              >
                {activeTab === "terminal" && (
                  <TerminalToy
                    externalCommand={queuedCmd}
                    onCommandConsumed={() => setQueuedCmd(null)}
                  />
                )}
                {activeTab === "shader" && <ShaderFlowToy />}
                {activeTab === "motion" && <MicroInteractionsToy />}
              </motion.div>
            </AnimatePresence>
          </BentoSurface>

          {/* Right Bento Context & Quick Launcher Column */}
          <div className="flex flex-col gap-4 lg:col-span-4 lg:gap-5">
            <BentoSurface
              theme="dev"
              spotlightColor="rgba(204, 255, 0, 0.09)"
              className="flex flex-1 flex-col justify-between p-5 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#CCFF00]">
                    ACTIVE MODULE
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    READY
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-bold text-white">
                  {activeMeta.label}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {activeMeta.desc}
                </p>
              </div>

              <div className="mt-5 border-t border-white/[0.07] pt-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  QUICK RUN
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {["whoami", "stack", "projects"].map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => {
                        setActiveTab("terminal");
                        setQueuedCmd(cmd);
                      }}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-zinc-300 transition-colors hover:border-[#CCFF00]/45 hover:text-white"
                    >
                      $ {cmd}
                    </button>
                  ))}
                </div>
              </div>
            </BentoSurface>

            <BentoSurface
              theme="dev"
              spotlightColor="rgba(0, 229, 255, 0.1)"
              className="p-5 sm:p-6"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00E5FF]">
                POWER SHORTCUTS
              </span>
              <div className="mt-3.5 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playSfx("paletteOpen");
                    setCommandOpen(true);
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2.5 font-mono text-[11px] text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/[0.08]"
                >
                  <Command className="h-3.5 w-3.5 text-[#00E5FF]" />
                  <span>Palette ⌘K</span>
                </button>
                <button
                  type="button"
                  onClick={() => triggerKonami()}
                  className="flex items-center justify-center gap-1.5 rounded-2xl border border-[#CCFF00]/25 bg-[#CCFF00]/[0.08] px-3 py-2.5 font-mono text-[11px] text-[#CCFF00] transition-colors hover:bg-[#CCFF00] hover:text-black"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Overdrive</span>
                </button>
              </div>
            </BentoSurface>
          </div>
        </div>
      </div>
    </section>
  );
}
