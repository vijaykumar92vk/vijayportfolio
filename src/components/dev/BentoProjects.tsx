"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Github,
  Layers,
  X,
} from "lucide-react";
import { DEV_PROJECTS, DevProject, ProjectStatus } from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import {
  APPLE_EASE,
  BentoArrowBadge,
  BentoSurface,
  Reveal,
} from "@/components/ui/motion";
import { cn } from "@/lib/utils";

type FilterValue = "All" | ProjectStatus;

const FILTERS: FilterValue[] = ["All", "Completed", "Ongoing", "Experimental"];

const STATUS_STYLE: Record<ProjectStatus, string> = {
  Completed: "border-[#CCFF00]/40 bg-[#CCFF00]/10 text-[#CCFF00]",
  Ongoing: "border-[#00E5FF]/40 bg-[#00E5FF]/10 text-[#00E5FF]",
  Experimental: "border-purple-400/40 bg-purple-400/10 text-purple-300",
};

const PROJECT_ACCENTS: Record<
  DevProject["previewStyle"],
  { accent: string; spotlight: string; bg: string }
> = {
  realtime: {
    accent: "#CCFF00",
    spotlight: "rgba(204, 255, 0, 0.12)",
    bg: "from-[#0D1610] via-[#090C0E] to-[#06070A]",
  },
  engine: {
    accent: "#00E5FF",
    spotlight: "rgba(0, 229, 255, 0.14)",
    bg: "from-[#09151C] via-[#090B0F] to-[#06070A]",
  },
  ai: {
    accent: "#A78BFA",
    spotlight: "rgba(167, 139, 250, 0.14)",
    bg: "from-[#120E1D] via-[#0A0B0F] to-[#06070A]",
  },
  design: {
    accent: "#38BDF8",
    spotlight: "rgba(56, 189, 248, 0.13)",
    bg: "from-[#0B1219] via-[#0A0B0E] to-[#06070A]",
  },
  cli: {
    accent: "#34D399",
    spotlight: "rgba(52, 211, 153, 0.12)",
    bg: "from-[#091512] via-[#090B0E] to-[#06070A]",
  },
};

function BinarySearchPreview({ accent }: { accent: string }) {
  const reduced = useReducedMotion();
  const arr = [4, 11, 19, 28, 37, 46, 59, 73];
  const steps = [
    { l: 0, m: 3, r: 7, note: "mid=28 < 59 → search right" },
    { l: 4, m: 5, r: 7, note: "mid=46 < 59 → search right" },
    { l: 6, m: 6, r: 7, note: "FOUND target 59 at index 6" },
  ];
  const [stepIdx, setStepIdx] = useState(2);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % steps.length);
    }, 2100);
    return () => window.clearInterval(id);
  }, [reduced, steps.length]);

  const current = steps[stepIdx];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="text-zinc-500">TARGET = 59 · O(log n)</span>
        <span style={{ color: accent }}>{current.note}</span>
      </div>
      <div className="grid grid-cols-8 gap-1.5">
        {arr.map((val, idx) => {
          const isMid = idx === current.m;
          const inRange = idx >= current.l && idx <= current.r;
          return (
            <motion.div
              key={val}
              animate={
                isMid && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }
              }
              transition={{ duration: 0.45 }}
              className={cn(
                "flex flex-col items-center justify-center rounded-xl border py-2 font-mono text-xs transition-colors",
                isMid
                  ? "border-[#34D399] bg-[#34D399]/20 font-bold text-white shadow-[0_0_20px_-6px_rgba(52,211,153,0.7)]"
                  : inRange
                  ? "border-white/15 bg-white/[0.05] text-zinc-200"
                  : "border-white/[0.05] bg-black/40 text-zinc-600"
              )}
            >
              <span>{val}</span>
              <span className="mt-0.5 text-[8px] text-zinc-500">
                {idx === current.m
                  ? "M"
                  : idx === current.l
                  ? "L"
                  : idx === current.r
                  ? "R"
                  : idx}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function RichProjectPreview({
  project,
  accent,
  isWide,
}: {
  project: DevProject;
  accent: string;
  isWide?: boolean;
}) {
  const reduced = useReducedMotion();

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#06070B]/90 p-4 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1 sm:p-5">
      {/* Window chrome */}
      <div className="mb-3.5 flex items-center justify-between border-b border-white/[0.06] pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: accent }}
          />
        </div>
        <span className="truncate font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
          {project.category}
        </span>
      </div>

      {/* Tailored live visual */}
      {project.previewStyle === "realtime" ? (
        <div className="space-y-3">
          {/* Interactive pipeline bar */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "REACT UI", sub: "Components" },
              { label: "EXPRESS API", sub: "GET /projects" },
              { label: "SQLITE DB", sub: "200 OK · 8ms" },
            ].map((node, i) => (
              <div
                key={node.label}
                className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.025] p-2.5"
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      backgroundColor: i === 2 ? "#34D399" : accent,
                    }}
                  />
                  <span className="truncate font-mono text-[9px] font-semibold tracking-wider text-white">
                    {node.label}
                  </span>
                </div>
                <p className="mt-1 truncate font-mono text-[9px] text-zinc-500">
                  {node.sub}
                </p>
              </div>
            ))}
          </div>

          <pre className="overflow-x-auto rounded-xl border border-white/[0.06] bg-black/55 p-3 font-mono text-[11px] leading-relaxed text-zinc-300">
            <code>{project.codeSnippet}</code>
          </pre>
        </div>
      ) : project.previewStyle === "engine" ? (
        <div className="relative space-y-2.5 py-1">
          {/* Animated playhead scanner */}
          {!reduced && (
            <motion.div
              aria-hidden="true"
              animate={{ left: ["26%", "92%", "26%"] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute bottom-0 top-0 z-10 w-px bg-gradient-to-b from-[#00E5FF] via-white to-transparent"
            />
          )}
          {[
            { name: "SCENE_01", width: "78%", offset: "4%" },
            { name: "SPRING_TX", width: "60%", offset: "16%" },
            { name: "CAPTIONS", width: "82%", offset: "8%" },
            { name: "AUDIO_FX", width: "70%", offset: "12%" },
          ].map((track, i) => (
            <div key={track.name} className="flex items-center gap-2.5">
              <span className="w-20 shrink-0 font-mono text-[9px] text-zinc-500">
                {track.name}
              </span>
              <div className="relative h-4 flex-1 overflow-hidden rounded-full bg-white/[0.04]">
                <motion.div
                  animate={
                    reduced ? undefined : { x: ["0%", "8%", "0%"] }
                  }
                  transition={{
                    duration: 4.2 + i * 0.7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{
                    width: track.width,
                    marginLeft: track.offset,
                    background: `linear-gradient(90deg, ${accent}38, ${accent})`,
                  }}
                  className="h-full rounded-full"
                />
              </div>
            </div>
          ))}
          <div className="flex items-center justify-between pt-1 font-mono text-[9px] text-zinc-500">
            <span>REMOTION COMPOSITION</span>
            <span style={{ color: accent }}>60 FPS · REACT → MP4</span>
          </div>
        </div>
      ) : project.previewStyle === "ai" ? (
        <div className="relative space-y-3 py-1">
          <div className="relative flex h-24 items-end gap-1 overflow-hidden rounded-xl border border-white/[0.05] bg-black/45 px-2.5 pb-2 pt-3">
            {!reduced && (
              <div
                aria-hidden="true"
                className="animate-scan-beam pointer-events-none absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-[#A78BFA]/25 to-transparent"
              />
            )}
            {[
              26, 60, 84, 34, 18, 16, 74, 94, 68, 22, 15, 78, 92, 54, 24, 72,
              46, 88,
            ].map((h, i) => (
              <motion.div
                key={i}
                animate={
                  reduced || h < 30
                    ? undefined
                    : { scaleY: [1, 0.78, 1.05, 1] }
                }
                transition={{
                  duration: 2.2 + (i % 4) * 0.45,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  height: `${h}%`,
                  transformOrigin: "bottom",
                  backgroundColor: h < 30 ? "rgba(255,255,255,0.12)" : accent,
                  opacity: h < 30 ? 0.5 : 0.9,
                }}
                className="flex-1 rounded-t-sm"
              />
            ))}
          </div>
          <div className="flex items-center justify-between font-mono text-[9px] text-zinc-500">
            <span>HIGHLIGHT DETECTION</span>
            <span style={{ color: accent }}>AUTO CLIPS + CAPTIONS</span>
          </div>
        </div>
      ) : project.previewStyle === "design" ? (
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-[#CCFF00]/25 bg-gradient-to-br from-[#101812] to-[#07090B] p-3">
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#CCFF00]">
              /DEV · BUILD
            </span>
            <p className="mt-1.5 text-xs font-semibold text-white">
              3D Robot &amp; Bento OS
            </p>
            <div className="mt-2.5 flex gap-1">
              <span className="h-1.5 w-8 rounded-full bg-[#CCFF00]/80" />
              <span className="h-1.5 w-4 rounded-full bg-[#00E5FF]/60" />
            </div>
          </div>
          <div className="rounded-xl border border-[#FF7A45]/25 bg-gradient-to-br from-[#1C1216] to-[#0A080C] p-3">
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#FF9B6A]">
              /CREATE · STUDIO
            </span>
            <p className="mt-1.5 text-xs font-semibold text-white">
              Films, Reels &amp; Grade
            </p>
            <div className="mt-2.5 flex gap-1">
              <span className="h-1.5 w-8 rounded-full bg-[#FF7A45]/80" />
              <span className="h-1.5 w-4 rounded-full bg-[#FF3B7F]/70" />
            </div>
          </div>
        </div>
      ) : (
        <BinarySearchPreview accent={accent} />
      )}

      {/* Compact highlights strip */}
      <div
        className={cn(
          "mt-4 grid grid-cols-3 gap-2 border-t border-white/[0.06] pt-3.5",
          isWide && "sm:gap-4"
        )}
      >
        {project.highlights.map((h) => (
          <div key={h.label} className="min-w-0">
            <p className="truncate font-mono text-xs font-semibold text-white">
              {h.value}
            </p>
            <p className="truncate font-mono text-[9px] uppercase tracking-wider text-zinc-500">
              {h.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Varied-Size Asymmetric Bento Project Grid adapted from Yi Xiang's /project showcase,
 * featuring live filter pills, custom per-project interactive visual previews,
 * and an accessible case-study drawer modal.
 */
export function BentoProjects() {
  const { playSfx } = useWorld();
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<FilterValue>("All");
  const [selected, setSelected] = useState<{
    project: DevProject;
    index: number;
  } | null>(null);
  const [openAccordion, setOpenAccordion] = useState<number>(0);
  const [copiedCode, setCopiedCode] = useState(false);

  const visibleProjects = useMemo(() => {
    if (filter === "All") return DEV_PROJECTS;
    return DEV_PROJECTS.filter((p) => p.status === filter);
  }, [filter]);

  // Escape key closes modal cleanly
  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  // Varied bento column spans (Yi Xiang asymmetric project grid cadence)
  const getSpanClass = (idx: number, total: number) => {
    if (total === 1) return "lg:col-span-12";
    if (total === 2) return idx === 0 ? "lg:col-span-7" : "lg:col-span-5";
    const pattern = [
      "lg:col-span-7", // 01: Wide featured
      "lg:col-span-5", // 02: Companion tall/medium
      "lg:col-span-5", // 03: Left feature
      "lg:col-span-7", // 04: Right wide
      "lg:col-span-12", // 05: Panoramic architectural card
    ];
    return pattern[idx % pattern.length];
  };

  const openModal = (project: DevProject, index: number) => {
    playSfx("click");
    setOpenAccordion(0);
    setCopiedCode(false);
    setSelected({ project, index });
  };

  return (
    <section
      id="dev-projects"
      className="relative border-b border-white/[0.07] bg-[#050608] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Pill Bar */}
        <Reveal className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-[#CCFF00]">
              <Layers className="h-3.5 w-3.5" />
              03 // SELECTED TECHNICAL WORK
            </span>
            <h2 className="mt-2.5 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Projects &amp;{" "}
              <span className="text-[#00E5FF]">experiments.</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm text-zinc-400">
              Varied-scale bento showcase of full-stack practice, Remotion
              programmatic video, and AI automation tracks. Select any card to
              inspect architecture and code patterns.
            </p>
          </div>

          {/* Interactive Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter projects by status"
            className="inline-flex flex-wrap items-center gap-1 rounded-full border border-white/[0.09] bg-[#0A0C10] p-1"
          >
            {FILTERS.map((f) => {
              const active = filter === f;
              const count =
                f === "All"
                  ? DEV_PROJECTS.length
                  : DEV_PROJECTS.filter((p) => p.status === f).length;
              return (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    playSfx("click");
                    setFilter(f);
                  }}
                  className={cn(
                    "relative z-10 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors",
                    active
                      ? "font-semibold text-black"
                      : "text-zinc-400 hover:text-white"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="build-project-filter"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#CCFF00]"
                    />
                  )}
                  <span>{f}</span>
                  <span
                    className={cn(
                      "text-[10px]",
                      active ? "text-black/70" : "text-zinc-500"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Varied-Size Asymmetric Bento Project Grid */}
        <motion.div
          layout={!reduced}
          className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const originalIndex = DEV_PROJECTS.findIndex(
                (p) => p.id === project.id
              );
              const style = PROJECT_ACCENTS[project.previewStyle];
              const spanClass = getSpanClass(idx, visibleProjects.length);
              const isPanoramic =
                spanClass === "lg:col-span-12" && visibleProjects.length > 1;

              return (
                <motion.div
                  key={project.id}
                  layout={!reduced}
                  initial={
                    reduced ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }
                  }
                  animate={
                    reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
                  }
                  exit={
                    reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }
                  }
                  transition={{
                    duration: reduced ? 0.16 : 0.45,
                    delay: reduced ? 0 : idx * 0.04,
                    ease: APPLE_EASE,
                  }}
                  className={cn("min-w-0", spanClass)}
                >
                  <BentoSurface
                    theme="dev"
                    interactive
                    spotlightColor={style.spotlight}
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect project: ${project.title}`}
                    onClick={() => openModal(project, originalIndex)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openModal(project, originalIndex);
                      }
                    }}
                    className={cn(
                      "flex h-full flex-col justify-between bg-gradient-to-br p-5 sm:p-7",
                      style.bg
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-full flex-col justify-between gap-6",
                        isPanoramic && "lg:grid lg:grid-cols-12 lg:items-center lg:gap-8"
                      )}
                    >
                      {/* Copy & Metadata Column */}
                      <div
                        className={cn(
                          "flex flex-col justify-between",
                          isPanoramic && "lg:col-span-6"
                        )}
                      >
                        <div>
                          {/* Top Bento Header Bar */}
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-500">
                                0{originalIndex + 1}
                              </span>
                              <span
                                className={cn(
                                  "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider",
                                  STATUS_STYLE[project.status]
                                )}
                              >
                                {project.status}
                              </span>
                              <span className="font-mono text-[11px] text-zinc-500">
                                {project.year}
                              </span>
                            </div>

                            <BentoArrowBadge theme="dev" />
                          </div>

                          <h3 className="mt-4 text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl">
                            {project.title}
                          </h3>

                          <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                            {project.tagline}
                          </p>
                        </div>

                        {/* Stack Chips + Direct Repo Link */}
                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap gap-1.5">
                            {project.stack.slice(0, 5).map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-white/[0.08] bg-black/45 px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                              >
                                {tag}
                              </span>
                            ))}
                            {project.stack.length > 5 && (
                              <span className="rounded-full border border-white/[0.08] bg-black/45 px-2.5 py-1 font-mono text-[10px] text-zinc-500">
                                +{project.stack.length - 5}
                              </span>
                            )}
                          </div>

                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => {
                              e.stopPropagation();
                              playSfx("click");
                            }}
                            aria-label={`Open ${project.title} on GitHub`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] text-zinc-300 transition-colors hover:border-white hover:bg-white hover:text-black"
                          >
                            <Github className="h-3 w-3" />
                            <span>Repo</span>
                          </a>
                        </div>
                      </div>

                      {/* Rich Visual Preview Column */}
                      <div className={cn(isPanoramic && "lg:col-span-6")}>
                        <RichProjectPreview
                          project={project}
                          accent={style.accent}
                          isWide={isPanoramic || spanClass === "lg:col-span-7"}
                        />
                      </div>
                    </div>
                  </BentoSurface>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case-Study Drawer Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="case-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="dev-case-title"
            className="fixed inset-0 z-[88] flex items-center justify-center bg-black/80 p-4 backdrop-blur-lg"
          >
            <motion.div
              key="case-sheet"
              initial={
                reduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: 28, scale: 0.96 }
              }
              animate={
                reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
              }
              exit={
                reduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: 18, scale: 0.96 }
              }
              transition={{ duration: 0.28, ease: APPLE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-[28px] border border-white/15 bg-[#090B0F] shadow-2xl"
            >
              {/* Atmospheric banner */}
              <div
                className={cn(
                  "relative border-b border-white/10 bg-gradient-to-br p-6 sm:p-8",
                  PROJECT_ACCENTS[selected.project.previewStyle].bg
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
                        PROJECT 0{selected.index + 1} ·{" "}
                        {selected.project.category}
                      </span>
                      <span
                        className={cn(
                          "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase",
                          STATUS_STYLE[selected.project.status]
                        )}
                      >
                        {selected.project.status}
                      </span>
                    </div>
                    <h3
                      id="dev-case-title"
                      className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-4xl"
                    >
                      {selected.project.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-zinc-300">
                      {selected.project.tagline}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close project breakdown"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/50 text-zinc-300 transition-colors hover:bg-white hover:text-black"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-7 p-6 sm:p-8">
                <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {selected.project.description}
                </p>

                {/* Highlight pills */}
                <div className="grid grid-cols-3 gap-3">
                  {selected.project.highlights.map((h) => (
                    <div
                      key={h.label}
                      className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                        {h.label}
                      </p>
                      <p className="mt-1 font-mono text-sm font-bold text-white">
                        {h.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Architecture Accordion */}
                <div>
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                    FOCUS AREAS &amp; ARCHITECTURE
                  </p>
                  <div className="divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-white/[0.02]">
                    {selected.project.architecture.map((item, i) => {
                      const open = openAccordion === i;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => {
                            playSfx("click");
                            setOpenAccordion(open ? -1 : i);
                          }}
                          className="w-full px-5 py-4 text-left transition-colors hover:bg-white/[0.03]"
                        >
                          <div className="flex items-center justify-between gap-4">
                            <span className="flex items-center gap-3 text-sm font-medium text-white">
                              <span className="font-mono text-xs text-[#CCFF00]">
                                0{i + 1}
                              </span>
                              <span>{item}</span>
                            </span>
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200",
                                open && "rotate-180 text-white"
                              )}
                            />
                          </div>
                          {open && (
                            <p className="mt-2.5 pl-7 font-mono text-xs text-zinc-400">
                              Stack: {selected.project.stack.join(" · ")}
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Core Code Pattern with Copy Button */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                      CODE PATTERN
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard
                          ?.writeText(selected.project.codeSnippet)
                          .catch(() => {});
                        playSfx("copy");
                        setCopiedCode(true);
                        window.setTimeout(() => setCopiedCode(false), 1800);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-zinc-300 hover:border-white/25 hover:text-white"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="h-3 w-3 text-[#CCFF00]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-black/80 p-4 font-mono text-xs leading-relaxed text-[#00E5FF]">
                    <code>{selected.project.codeSnippet}</code>
                  </pre>
                </div>

                {/* Direct Links */}
                <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                  <a
                    href={selected.project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#CCFF00] px-5 py-2.5 font-mono text-xs font-bold text-black transition-opacity hover:opacity-90"
                  >
                    <Github className="h-3.5 w-3.5" />
                    View on GitHub
                  </a>
                  <a
                    href={selected.project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-xs text-white transition-colors hover:bg-white/10"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Repositories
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
