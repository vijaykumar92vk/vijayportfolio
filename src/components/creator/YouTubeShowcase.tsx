"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Film, Play, Sparkles, X, CheckCircle2 } from "lucide-react";
import {
  CREATOR_PROJECTS,
  CreatorProject,
  ProjectStatus,
} from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "All",
  "Travel Film",
  "Content Series",
  "Event Media",
  "Motion & Design",
] as const;

const STATUS_BADGE: Record<ProjectStatus, string> = {
  Completed: "border-emerald-400/40 bg-emerald-400/15 text-emerald-300",
  Ongoing: "border-[#FF6B35]/45 bg-[#FF6B35]/15 text-[#FF6B35]",
  Experimental: "border-[#FF2E88]/45 bg-[#FF2E88]/15 text-[#FF2E88]",
};

function ScrubVideoCard({
  project,
  onSelect,
}: {
  project: CreatorProject;
  onSelect: (p: CreatorProject) => void;
}) {
  const { playSfx } = useWorld();
  const [scrubProgress, setScrubProgress] = useState(0);
  const [hovering, setHovering] = useState(false);

  const sceneIdx = Math.min(
    project.scenes.length - 1,
    Math.floor(scrubProgress * project.scenes.length)
  );
  const activeScene = project.scenes[sceneIdx];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      onClick={() => {
        playSfx("click");
        onSelect(project);
      }}
      onMouseEnter={() => {
        setHovering(true);
        playSfx("hover");
      }}
      onMouseLeave={() => {
        setHovering(false);
        setScrubProgress(0);
      }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const ratio = Math.max(
          0,
          Math.min(0.99, (e.clientX - rect.left) / rect.width)
        );
        setScrubProgress(ratio);
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className="group cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-[#120D10]/90 transition-all duration-300 hover:border-[#FF2E88]/45"
    >
      {/* Interactive Hover-Scrubbing Preview */}
      <div className="relative aspect-video w-full overflow-hidden bg-black">
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          style={{
            transform: hovering
              ? `scale(1.08) translateX(${(scrubProgress - 0.5) * -14}px)`
              : "scale(1)",
          }}
          className="object-cover transition-transform duration-200 ease-out"
        />

        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-t transition-opacity duration-200",
            activeScene.hue,
            hovering ? "opacity-75" : "opacity-35"
          )}
        />

        {/* Top badges */}
        <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/15 bg-black/70 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-md">
            {project.category}
          </span>
          <span
            className={cn(
              "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md",
              STATUS_BADGE[project.status]
            )}
          >
            {project.status}
          </span>
        </div>

        {/* Live Scrub Scene Readout */}
        {hovering && (
          <div className="absolute bottom-4 left-3 right-3 z-10 rounded-xl border border-white/15 bg-black/75 p-2.5 backdrop-blur-md">
            <div className="flex items-center justify-between font-mono text-[10px] text-[#FF6B35]">
              <span>SCENE 0{sceneIdx + 1}/04</span>
              <span>{activeScene.label}</span>
            </div>
            <p className="mt-0.5 truncate text-xs text-zinc-200">
              {activeScene.caption}
            </p>
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 h-1 bg-white/15">
          <div
            style={{ width: `${hovering ? scrubProgress * 100 : 0}%` }}
            className="h-full bg-gradient-to-r from-[#FF2E88] to-[#FF6B35]"
          />
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-zinc-400">
          <span className="flex items-center gap-1 text-white">
            <Film className="h-3.5 w-3.5 text-[#FF2E88]" />
            {project.format}
          </span>
          <span className="text-[#FF6B35]">{project.highlightTag}</span>
          <span>{project.year}</span>
        </div>

        <h3 className="mt-2.5 text-lg font-bold leading-snug text-white transition-colors group-hover:text-[#FF2E88]">
          {project.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-400">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-zinc-300"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export function YouTubeShowcase() {
  const { playSfx } = useWorld();
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const [activeProject, setActiveProject] = useState<CreatorProject | null>(
    null
  );
  const [modalScene, setModalScene] = useState(0);

  const visible =
    filter === "All"
      ? CREATOR_PROJECTS
      : CREATOR_PROJECTS.filter((v) => v.category === filter);

  return (
    <section id="creator-videos" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#FF6B35]">
              <Sparkles className="h-4 w-4" />
              02 // CREATIVE PROJECTS &amp; MEDIA PRODUCTION
            </span>
            <h2 className="mt-2 font-display text-5xl tracking-wider text-white sm:text-6xl">
              FILMS, SERIES &amp;{" "}
              <span className="text-[#FF2E88]">EXPERIMENTS.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  playSfx("click");
                  setFilter(cat);
                }}
                className={cn(
                  "rounded-xl border px-3 py-1.5 font-mono text-[11px] transition-all",
                  filter === cat
                    ? "border-[#FF2E88] bg-gradient-to-r from-[#FF2E88] to-[#FF6B35] font-bold text-white"
                    : "border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visible.map((project) => (
            <ScrubVideoCard
              key={project.id}
              project={project}
              onSelect={(p) => {
                setModalScene(0);
                setActiveProject(p);
              }}
            />
          ))}
        </div>
      </div>

      {/* Project Breakdown & Scene Screening Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            key="video-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/15 bg-[#120C10] p-5 shadow-2xl sm:p-7"
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF6B35]">
                      {activeProject.category} · {activeProject.format} ·{" "}
                      {activeProject.year}
                    </span>
                    <span
                      className={cn(
                        "rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase",
                        STATUS_BADGE[activeProject.status]
                      )}
                    >
                      {activeProject.status}
                    </span>
                  </div>
                  <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project screening"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 text-zinc-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black">
                <Image
                  src={activeProject.thumbnail}
                  alt={activeProject.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover opacity-85"
                />
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-t",
                    activeProject.scenes[modalScene].hue
                  )}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-[#FF2E88] to-[#FF6B35] text-white shadow-creator-glow">
                    <Play className="ml-1 h-7 w-7 fill-current" />
                  </span>
                  <p className="mt-4 font-mono text-xs uppercase tracking-widest text-[#FF6B35]">
                    BEAT {modalScene + 1} ·{" "}
                    {activeProject.scenes[modalScene].time}
                  </p>
                  <h4 className="mt-1 font-display text-4xl tracking-wider text-white">
                    {activeProject.scenes[modalScene].label}
                  </h4>
                  <p className="mt-1 max-w-lg text-sm text-zinc-200">
                    {activeProject.scenes[modalScene].caption}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {activeProject.scenes.map((sc, idx) => (
                  <button
                    key={sc.label}
                    type="button"
                    onClick={() => {
                      playSfx("click");
                      setModalScene(idx);
                    }}
                    className={cn(
                      "rounded-xl border p-3 text-left transition-colors",
                      modalScene === idx
                        ? "border-[#FF2E88] bg-[#FF2E88]/20 text-white"
                        : "border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white"
                    )}
                  >
                    <div className="font-mono text-[10px] text-[#FF6B35]">
                      {sc.time}
                    </div>
                    <div className="mt-0.5 text-xs font-semibold">
                      {sc.label}
                    </div>
                  </button>
                ))}
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-300">
                {activeProject.summary}
              </p>

              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  Skills Demonstrated
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeProject.skillsDemonstrated.map((sk) => (
                    <span
                      key={sk}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-200"
                    >
                      <CheckCircle2 className="h-3 w-3 text-[#FF6B35]" />
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
