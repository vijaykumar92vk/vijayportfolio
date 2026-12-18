"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  Github,
  X,
} from "lucide-react";
import { DEV_PROJECTS, DevProject, ProjectStatus } from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import { SpotlightCard } from "@/components/ui/aceternity";
import { cn } from "@/lib/utils";

const STATUS_STYLE: Record<ProjectStatus, string> = {
  Completed: "border-emerald-400/35 bg-emerald-400/10 text-emerald-300",
  Ongoing: "border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#38BDF8]",
  Experimental: "border-purple-400/35 bg-purple-400/10 text-purple-300",
};

// Distinct, restrained atmospheric dark studio gradients per project (reference 00:06-00:08 inspired)
const PROJECT_THEMES = [
  {
    bg: "from-[#0A1419] via-[#090B0E] to-[#08090C]",
    spotlight: "rgba(56, 189, 248, 0.14)",
    accent: "#38BDF8",
  },
  {
    bg: "from-[#120D1F] via-[#0A0B0F] to-[#08090C]",
    spotlight: "rgba(167, 139, 250, 0.14)",
    accent: "#A78BFA",
  },
  {
    bg: "from-[#0A1815] via-[#090C0C] to-[#08090C]",
    spotlight: "rgba(52, 211, 153, 0.13)",
    accent: "#34D399",
  },
  {
    bg: "from-[#141418] via-[#0A0B0E] to-[#08090C]",
    spotlight: "rgba(255, 255, 255, 0.1)",
    accent: "#E4E4E7",
  },
  {
    bg: "from-[#19130C] via-[#0B0B0D] to-[#08090C]",
    spotlight: "rgba(251, 191, 36, 0.12)",
    accent: "#FBBF24",
  },
];

function ShowcaseVisual({
  project,
  accent,
}: {
  project: DevProject;
  accent: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#06070A]/90 p-5 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1.5">
      {/* Subtle window header */}
      <div className="mb-4 flex items-center justify-between border-b border-white/[0.06] pb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: accent }}
          />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
          {project.category}
        </span>
      </div>

      {/* Preview content tailored to project type */}
      {project.previewStyle === "engine" ? (
        <div className="space-y-3 py-1">
          {["COMPOSITION", "SPRING_TEXT", "TRANSITION", "AUDIO_SYNC"].map(
            (track, i) => (
              <div key={track} className="flex items-center gap-3">
                <span className="w-24 font-mono text-[10px] text-zinc-500">
                  {track}
                </span>
                <div className="h-3.5 flex-1 overflow-hidden rounded-full bg-white/[0.04]">
                  <motion.div
                    animate={{ x: ["0%", "10%", "0%"] }}
                    transition={{
                      duration: 4.5 + i,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    style={{
                      width: `${[74, 58, 86, 66][i]}%`,
                      background: `linear-gradient(90deg, ${accent}33, ${accent})`,
                    }}
                    className="h-full rounded-full"
                  />
                </div>
              </div>
            )
          )}
        </div>
      ) : project.previewStyle === "ai" ? (
        <div className="space-y-3 py-1">
          <div className="flex h-24 items-end gap-1.5">
            {[24, 62, 86, 32, 16, 14, 72, 92, 66, 18, 12, 78, 94, 54, 22, 74].map(
              (h, i) => (
                <div
                  key={i}
                  style={{
                    height: `${h}%`,
                    backgroundColor: h < 24 ? "rgba(255,255,255,0.12)" : accent,
                    opacity: h < 24 ? 0.5 : 0.85,
                  }}
                  className="flex-1 rounded-t-sm"
                />
              )
            )}
          </div>
          <div className="flex justify-between font-mono text-[10px] text-zinc-500">
            <span>ANALYZE LONG-FORM</span>
            <span style={{ color: accent }}>AUTO SHORTS &amp; CAPTIONS</span>
          </div>
        </div>
      ) : (
        <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-zinc-300">
          <code>{project.codeSnippet}</code>
        </pre>
      )}

      {/* Bottom highlight strip */}
      <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/[0.06] pt-4">
        {project.highlights.map((h) => (
          <div key={h.label}>
            <p className="font-mono text-xs font-semibold text-white">
              {h.value}
            </p>
            <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">
              {h.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Full-Width Editorial Project Showcase + Interactive Case-Study Drawer
 * inspired by frames 00:06-00:08 and 00:14-00:22 of the reference video.
 */
export function BentoProjects() {
  const { playSfx } = useWorld();
  const [selected, setSelected] = useState<{
    project: DevProject;
    index: number;
  } | null>(null);
  const [openAccordion, setOpenAccordion] = useState<number>(0);

  return (
    <section
      id="dev-projects"
      className="relative border-b border-white/[0.07] bg-[#060608] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">
              03 // SELECTED TECHNICAL WORK
            </span>
            <h2 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Projects &amp;{" "}
              <span className="text-[#38BDF8]">experiments.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Every build is clearly tagged as Completed, Ongoing, or
            Experimental. Click any showcase to open its breakdown.
          </p>
        </div>

        {/* Full-Width Atmospheric Editorial Cards */}
        <div className="space-y-6">
          {DEV_PROJECTS.map((project, idx) => {
            const theme = PROJECT_THEMES[idx % PROJECT_THEMES.length];

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard
                  spotlightColor={theme.spotlight}
                  onClick={() => {
                    playSfx("click");
                    setOpenAccordion(0);
                    setSelected({ project, index: idx });
                  }}
                  className={cn(
                    "cursor-pointer bg-gradient-to-br p-6 sm:p-9 lg:p-11",
                    theme.bg
                  )}
                >
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                    {/* Left Copy */}
                    <div className="flex min-w-0 flex-col justify-between lg:col-span-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-xs tracking-[0.22em] text-zinc-500">
                            0{idx + 1} / 0{DEV_PROJECTS.length}
                          </span>
                          <span className="h-1 w-1 rounded-full bg-zinc-600" />
                          <span
                            className={cn(
                              "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider",
                              STATUS_STYLE[project.status]
                            )}
                          >
                            {project.status}
                          </span>
                          <span className="font-mono text-xs text-zinc-500">
                            {project.year}
                          </span>
                        </div>

                        <h3 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-white transition-colors group-hover:text-white sm:text-4xl">
                          {project.title}
                        </h3>

                        <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base">
                          {project.description}
                        </p>

                        <div className="mt-6 flex flex-wrap gap-1.5">
                          {project.stack.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/[0.08] bg-black/40 px-3 py-1 font-mono text-[11px] text-zinc-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-xs text-white transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
                          <span>Inspect Breakdown</span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>

                    {/* Right Elevated Visual Preview */}
                    <div className="min-w-0 lg:col-span-6">
                      <ShowcaseVisual project={project} accent={theme.accent} />
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Editorial Case-Study Drawer Modal (Reference 00:14-00:22 inspired!) */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="case-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[88] flex items-center justify-center bg-black/80 p-4 backdrop-blur-lg"
          >
            <motion.div
              key="case-sheet"
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-[28px] border border-white/15 bg-[#090A0E] shadow-2xl"
            >
              {/* Atmospheric top banner */}
              <div
                className={cn(
                  "relative border-b border-white/10 bg-gradient-to-br p-6 sm:p-8",
                  PROJECT_THEMES[selected.index % PROJECT_THEMES.length].bg
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
                        PROJECT 0{selected.index + 1} · {selected.project.category}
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
                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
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
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/40 text-zinc-300 transition-colors hover:bg-white hover:text-black"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-8 p-6 sm:p-8">
                <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {selected.project.description}
                </p>

                {/* Interactive Accordion Rows (inspired by reference 00:20) */}
                <div>
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                    FOCUS AREAS &amp; SKILLS DEMONSTRATED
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
                              <span className="font-mono text-xs text-[#38BDF8]">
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
                              Applied using{" "}
                              {selected.project.stack.slice(0, 4).join(", ")} ·
                              Status: {selected.project.status}
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Core Code Pattern */}
                <div>
                  <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                    CODE PATTERN
                  </p>
                  <pre className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-black/75 p-4 font-mono text-xs leading-relaxed text-[#38BDF8]">
                    <code>{selected.project.codeSnippet}</code>
                  </pre>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                  <a
                    href={selected.project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono text-xs font-semibold text-black transition-opacity hover:opacity-90"
                  >
                    <Github className="h-3.5 w-3.5" />
                    View on GitHub
                  </a>
                  <a
                    href={selected.project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-xs text-white hover:bg-white/10"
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
