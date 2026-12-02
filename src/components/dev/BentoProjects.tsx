"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  Github,
  Layers,
  X,
  CheckCircle2,
} from "lucide-react";
import { DEV_PROJECTS, DevProject, ProjectStatus } from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<ProjectStatus, string> = {
  Completed: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
  Ongoing: "border-[#CCFF00]/40 bg-[#CCFF00]/10 text-[#CCFF00]",
  Experimental: "border-[#00E5FF]/40 bg-[#00E5FF]/10 text-[#00E5FF]",
};

function ProjectPreviewVisual({
  style,
  accent,
}: {
  style: DevProject["previewStyle"];
  accent: "lime" | "cyan";
}) {
  const color = accent === "lime" ? "#CCFF00" : "#00E5FF";

  if (style === "engine") {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-white/10 bg-[#07090B] p-4">
        <div className="mb-3 flex items-center justify-between font-mono text-[10px] text-zinc-500">
          <span>REMOTION // REACT VIDEO ENGINE</span>
          <span style={{ color }}>● 30 FPS COMP</span>
        </div>
        <div className="space-y-2.5">
          {["INTRO_TITLE", "SCENE_TRANS", "KINETIC_TXT", "AUDIO_SYNC"].map(
            (label, idx) => (
              <div key={label} className="flex items-center gap-2">
                <span className="w-20 font-mono text-[9px] text-zinc-500">
                  {label}
                </span>
                <div className="h-4 flex-1 overflow-hidden rounded bg-white/[0.04]">
                  <motion.div
                    initial={{ x: "-8%" }}
                    animate={{ x: ["0%", "12%", "0%"] }}
                    transition={{
                      duration: 4 + idx,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    style={{
                      width: `${[76, 54, 88, 66][idx]}%`,
                      background:
                        idx % 2 === 0
                          ? `linear-gradient(90deg, ${color}33, ${color}aa)`
                          : "linear-gradient(90deg, rgba(0,229,255,0.25), rgba(0,229,255,0.75))",
                    }}
                    className="h-full rounded border-r-2 border-white/80"
                  />
                </div>
              </div>
            )
          )}
        </div>
      </div>
    );
  }

  if (style === "realtime") {
    return (
      <div className="relative h-40 w-full overflow-hidden rounded-xl border border-white/10 bg-[#07090B] p-4">
        <div className="mb-2 flex items-center justify-between font-mono text-[10px]">
          <span className="text-zinc-500">CCBP FULL-STACK FLOW</span>
          <span style={{ color }}>REACT · EXPRESS · SQLITE</span>
        </div>
        <svg viewBox="0 0 260 80" className="h-24 w-full">
          <defs>
            <linearGradient id="rtFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.4" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 62 L24 54 L48 58 L74 36 L98 42 L124 20 L148 28 L174 16 L200 30 L226 14 L260 22 L260 80 L0 80 Z"
            fill="url(#rtFill)"
          />
          <motion.path
            d="M0 62 L24 54 L48 58 L74 36 L98 42 L124 20 L148 28 L174 16 L200 30 L226 14 L260 22"
            fill="none"
            stroke={color}
            strokeWidth="2.2"
            pathLength={1}
            strokeDasharray="1"
            initial={{ strokeDashoffset: 0.8 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        </svg>
      </div>
    );
  }

  if (style === "ai") {
    const bars = [
      22, 68, 84, 30, 12, 10, 74, 92, 64, 15, 11, 80, 96, 54, 18, 72,
    ];
    return (
      <div className="relative flex h-40 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#07090B] p-4">
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span className="text-zinc-500">AUTO CLIP &amp; CAPTION PIPELINE</span>
          <span style={{ color }}>LONG → SHORTS</span>
        </div>
        <div className="flex h-20 items-end gap-1.5">
          {bars.map((h, i) => {
            const cut = h < 20;
            return (
              <div
                key={i}
                style={{
                  height: `${h}%`,
                  backgroundColor: cut ? "rgba(255,46,136,0.45)" : color,
                }}
                className={cn(
                  "flex-1 rounded-t-sm transition-opacity",
                  cut ? "opacity-45" : "opacity-85"
                )}
              />
            );
          })}
        </div>
      </div>
    );
  }

  if (style === "design") {
    return (
      <div className="relative flex h-32 w-full items-center justify-center gap-3 overflow-hidden rounded-xl border border-white/10 bg-[#07090B] p-4">
        <motion.div
          animate={{ scale: [1, 1.07, 1], rotate: [0, 2.5, 0] }}
          transition={{ duration: 3.5, repeat: Infinity }}
          className="rounded-xl border border-[#00E5FF]/50 bg-[#00E5FF]/10 px-4 py-2 font-mono text-xs text-[#00E5FF]"
        >
          Three.js + Next.js
        </motion.div>
        <div className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 font-mono text-[10px] text-zinc-400">
          BUILD × CREATE
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-32 w-full flex-col justify-center overflow-hidden rounded-xl border border-white/10 bg-[#07090B] p-4 font-mono text-xs">
      <p className="text-zinc-500">$ g++ -O2 dsa_practice.cpp -o solve</p>
      <p className="mt-1.5 text-[#CCFF00]">
        ✓ Arrays · Strings · Functions · Logic
      </p>
      <p className="mt-1 text-[#00E5FF]">→ DBMS &amp; SQL queries synced</p>
    </div>
  );
}

function BentoCard({
  project,
  onSelect,
}: {
  project: DevProject;
  onSelect: (p: DevProject) => void;
}) {
  const { playSfx } = useWorld();
  const cardRef = useRef<HTMLDivElement>(null);

  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const rotateX = useSpring(useMotionValue(0), { stiffness: 240, damping: 24 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 240, damping: 24 });

  const glareBg = useMotionTemplate`radial-gradient(320px circle at ${glareX}% ${glareY}%, ${
    project.accent === "lime"
      ? "rgba(204, 255, 0, 0.14)"
      : "rgba(0, 229, 255, 0.16)"
  }, transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    glareX.set(px * 100);
    glareY.set(py * 100);
    rotateX.set((0.5 - py) * 9);
    rotateY.set((px - 0.5) * 9);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const colSpan =
    project.size === "large"
      ? "md:col-span-7"
      : project.size === "medium"
      ? "md:col-span-5"
      : "md:col-span-6";

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => playSfx("hover")}
      onClick={() => {
        playSfx("click");
        onSelect(project);
      }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55 }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className={cn(
        "group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0A0D0F]/90 p-6 transition-colors duration-300 hover:border-white/25",
        colSpan
      )}
    >
      <motion.div
        style={{ background: glareBg }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative z-10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span
            className={cn(
              "rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest",
              project.accent === "lime"
                ? "border-[#CCFF00]/35 bg-[#CCFF00]/10 text-[#CCFF00]"
                : "border-[#00E5FF]/35 bg-[#00E5FF]/10 text-[#00E5FF]"
            )}
          >
            {project.category}
          </span>
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider",
                STATUS_STYLES[project.status]
              )}
            >
              {project.status}
            </span>
            <span className="font-mono text-xs text-zinc-500">
              {project.year}
            </span>
          </div>
        </div>

        <ProjectPreviewVisual
          style={project.previewStyle}
          accent={project.accent}
        />

        <div className="mt-5 flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-zinc-400">{project.tagline}</p>
          </div>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition-all group-hover:border-[#CCFF00] group-hover:bg-[#CCFF00] group-hover:text-black">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>

      <div className="relative z-10 mt-6">
        <div className="mb-4 flex flex-wrap gap-3 border-y border-white/5 py-3">
          {project.highlights.map((m) => (
            <div key={m.label} className="pr-3">
              <div className="font-mono text-sm font-bold text-white">
                {m.value}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function BentoProjects() {
  const [selected, setSelected] = useState<DevProject | null>(null);

  return (
    <section id="dev-projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#CCFF00]">
              <Code2 className="h-4 w-4" />
              01 // SOFTWARE &amp; TECHNICAL PROJECTS
            </span>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Practical code,{" "}
              <span className="text-[#00E5FF]">transparent progress.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Each project is clearly labeled as{" "}
            <span className="text-emerald-300">Completed</span>,{" "}
            <span className="text-[#CCFF00]">Ongoing</span>, or{" "}
            <span className="text-[#00E5FF]">Experimental</span>. Click any card
            to inspect focus areas and code patterns.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {DEV_PROJECTS.map((project) => (
            <BentoCard
              key={project.id}
              project={project}
              onSelect={setSelected}
            />
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="proj-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[88] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              key="proj-modal-content"
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[86vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#090C0E] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#CCFF00]">
                      {selected.category} · {selected.year}
                    </span>
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider",
                        STATUS_STYLES[selected.status]
                      )}
                    >
                      {selected.status}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-2xl font-bold text-white sm:text-3xl">
                    {selected.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    {selected.tagline}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close project details"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 text-zinc-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-6">
                <p className="text-sm leading-relaxed text-zinc-300">
                  {selected.description}
                </p>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {selected.highlights.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <div className="font-mono text-xl font-bold text-[#CCFF00]">
                        {m.value}
                      </div>
                      <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00E5FF]">
                    <Layers className="h-3.5 w-3.5" />
                    Skills &amp; Areas Demonstrated
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selected.architecture.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#CCFF00]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                    Code Pattern
                  </h4>
                  <pre className="mt-2 overflow-x-auto rounded-2xl border border-white/10 bg-black/80 p-4 font-mono text-xs leading-relaxed text-[#CCFF00]">
                    <code>{selected.codeSnippet}</code>
                  </pre>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#CCFF00] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-black transition-shadow hover:shadow-dev-glow"
                  >
                    <Github className="h-3.5 w-3.5" />
                    View on GitHub
                  </a>
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/10"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Explore Repositories
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
