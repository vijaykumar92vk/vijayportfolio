"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Clapperboard,
  ExternalLink,
  Film,
  Play,
  X,
  Youtube,
} from "lucide-react";
import {
  CREATOR_PROJECTS,
  CreatorProject,
  ProjectStatus,
  SITE_CONFIG,
  YOUTUBE_VIDEOS,
  YouTubeVideoItem,
} from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import {
  APPLE_EASE,
  BentoArrowBadge,
  BentoSurface,
  Reveal,
} from "@/components/ui/motion";
import { cn } from "@/lib/utils";

const STATUS_STYLE: Record<ProjectStatus, string> = {
  Completed: "border-emerald-400/35 bg-emerald-400/10 text-emerald-300",
  Ongoing: "border-[#FF7A45]/40 bg-[#FF7A45]/12 text-[#FF9B6A]",
  Experimental: "border-[#FF3B7F]/40 bg-[#FF3B7F]/12 text-rose-300",
};

const VIDEO_THEMES = [
  {
    bg: "from-[#1F1215] via-[#100C12] to-[#08070B]",
    spotlight: "rgba(255, 122, 69, 0.16)",
    accent: "#FF9B6A",
  },
  {
    bg: "from-[#1B101D] via-[#0F0B13] to-[#08070B]",
    spotlight: "rgba(255, 59, 127, 0.15)",
    accent: "#FF5C93",
  },
  {
    bg: "from-[#1A1510] via-[#100D11] to-[#08070B]",
    spotlight: "rgba(253, 230, 138, 0.14)",
    accent: "#FDE68A",
  },
];

type ArchiveFilter = "All" | CreatorProject["category"];
const ARCHIVE_FILTERS: ArchiveFilter[] = [
  "All",
  "Travel Film",
  "Content Series",
  "Event Media",
  "Motion & Design",
];

/**
 * Varied-Size Bento Media Grid for CREATE:
 * 1) Asymmetric 12-col Featured YouTube Films showcase with playable embedded modal.
 * 2) Filterable Creative Productions & Series bento archive surfacing travel films,
 *    campus series, event media, and motion studies with scene storyboard drawer.
 */
export function YouTubeShowcase() {
  const { playSfx } = useWorld();
  const reduced = useReducedMotion();
  const [selectedVideo, setSelectedVideo] = useState<{
    video: YouTubeVideoItem;
    index: number;
  } | null>(null);
  const [selectedProject, setSelectedProject] = useState<CreatorProject | null>(
    null
  );
  const [archiveFilter, setArchiveFilter] = useState<ArchiveFilter>("All");
  const [openAccordion, setOpenAccordion] = useState<number>(0);
  const [titles, setTitles] = useState<Record<string, string>>({});

  // Fetch live titles from YouTube oEmbed when internet is available
  useEffect(() => {
    let active = true;
    YOUTUBE_VIDEOS.forEach((v) => {
      if (!v.youtubeId) return;
      fetch(
        `https://www.youtube.com/oembed?url=${encodeURIComponent(
          `https://www.youtube.com/watch?v=${v.youtubeId}`
        )}&format=json`
      )
        .then((res) => (res.ok ? res.json() : null))
        .then((json: { title?: string } | null) => {
          if (active && json?.title) {
            setTitles((prev) => ({ ...prev, [v.id]: json.title! }));
          }
        })
        .catch(() => {});
    });
    return () => {
      active = false;
    };
  }, []);

  // Escape closes modals
  useEffect(() => {
    if (!selectedVideo && !selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedVideo(null);
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedVideo, selectedProject]);

  const filteredArchive = useMemo(() => {
    if (archiveFilter === "All") return CREATOR_PROJECTS;
    return CREATOR_PROJECTS.filter((p) => p.category === archiveFilter);
  }, [archiveFilter]);

  const getTitle = (video: YouTubeVideoItem) => titles[video.id] || video.title;

  const openVideo = (video: YouTubeVideoItem, index: number) => {
    playSfx("click");
    setOpenAccordion(0);
    setSelectedVideo({ video, index });
  };

  return (
    <section
      id="creator-videos"
      className="relative border-b border-white/[0.07] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-[#FF9B6A]">
              <Film className="h-3.5 w-3.5" />
              03 // FEATURED YOUTUBE FILMS &amp; PRODUCTIONS
            </span>
            <h2 className="mt-2.5 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              YouTube films &amp;{" "}
              <span className="font-editorial font-normal italic text-[#FF9B6A]">
                visual stories.
              </span>
            </h2>
          </div>

          <a
            href={SITE_CONFIG.socials.youtube}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs text-zinc-200 transition-colors hover:border-[#FF7A45] hover:bg-[#FF7A45] hover:text-black"
          >
            <Youtube className="h-3.5 w-3.5" />
            <span>@Vijaykumar92vk</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </Reveal>

        {/* Varied-Size Asymmetric YouTube Bento Grid (7 + 5 + 12 Panoramic) */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {YOUTUBE_VIDEOS.map((video, idx) => {
            const theme = VIDEO_THEMES[idx % VIDEO_THEMES.length];
            const displayTitle = getTitle(video);
            const spanClass =
              idx === 0
                ? "lg:col-span-7"
                : idx === 1
                ? "lg:col-span-5"
                : "lg:col-span-12";
            const isPanoramic = idx === 2;

            return (
              <Reveal
                key={video.id}
                delay={idx * 0.06}
                className={cn("min-w-0", spanClass)}
              >
                <BentoSurface
                  theme="creator"
                  interactive
                  role="button"
                  tabIndex={0}
                  aria-label={`Play YouTube video: ${displayTitle}`}
                  onClick={() => openVideo(video, idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openVideo(video, idx);
                    }
                  }}
                  spotlightColor={theme.spotlight}
                  className={cn(
                    "h-full bg-gradient-to-br p-5 sm:p-7",
                    theme.bg
                  )}
                >
                  <div
                    className={cn(
                      "flex h-full flex-col justify-between gap-5",
                      isPanoramic &&
                        "lg:grid lg:grid-cols-12 lg:items-center lg:gap-8"
                    )}
                  >
                    {/* Visual Thumbnail Stage */}
                    <div
                      className={cn(
                        "relative overflow-hidden rounded-[20px] border border-white/[0.09] bg-black",
                        isPanoramic ? "aspect-video lg:col-span-6" : "aspect-video w-full"
                      )}
                    >
                      <Image
                        src={video.thumbnail}
                        alt={displayTitle}
                        fill
                        sizes={
                          isPanoramic
                            ? "(max-width: 1024px) 100vw, 48vw"
                            : "(max-width: 1024px) 100vw, 55vw"
                        }
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                      {/* Top pills */}
                      <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
                        <span className="rounded-full border border-white/15 bg-black/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-200 backdrop-blur-md">
                          0{idx + 1} · YOUTUBE
                        </span>
                        <span
                          className={cn(
                            "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase backdrop-blur-md",
                            STATUS_STYLE[video.status]
                          )}
                        >
                          {video.highlightTag}
                        </span>
                      </div>

                      {/* Center Play Orb */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-black/70 text-white shadow-2xl backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#FF7A45] group-hover:bg-[#FF7A45] group-hover:text-black">
                          <Play className="ml-0.5 h-5 w-5 fill-current" />
                        </span>
                      </div>

                      {/* Bottom duration/action strip */}
                      <div className="absolute inset-x-3.5 bottom-3 flex items-center justify-between font-mono text-[10px] text-zinc-200">
                        <span className="rounded-md bg-black/70 px-2 py-0.5 backdrop-blur-md">
                          Click to Watch &amp; Inspect Beats
                        </span>
                        <span style={{ color: theme.accent }}>{video.year}</span>
                      </div>
                    </div>

                    {/* Metadata & Beats Column */}
                    <div
                      className={cn(
                        "flex flex-col justify-between",
                        isPanoramic && "lg:col-span-6"
                      )}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-xl font-bold tracking-[-0.025em] text-white sm:text-2xl">
                            {displayTitle}
                          </h3>
                          <BentoArrowBadge theme="creator" size="sm" />
                        </div>

                        <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                          {video.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {video.tools.map((tool) => (
                            <span
                              key={tool}
                              className="rounded-full border border-white/[0.08] bg-black/40 px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                        <div className="flex flex-wrap gap-4">
                          {video.highlights.slice(0, 2).map((h) => (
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

                        <a
                          href={video.watchUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => {
                            e.stopPropagation();
                            playSfx("click");
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] text-zinc-200 transition-colors hover:border-[#FF7A45] hover:bg-[#FF7A45] hover:text-black"
                        >
                          <Youtube className="h-3.5 w-3.5" />
                          <span>YouTube</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </BentoSurface>
              </Reveal>
            );
          })}
        </div>

        {/* Curated Creative Productions & Series Bento Archive (CREATOR_PROJECTS) */}
        <div className="mt-16">
          <div className="mb-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
                <Clapperboard className="h-3.5 w-3.5 text-[#FF9B6A]" />
                PRODUCTION ARCHIVE // TRAVEL FILMS, SERIES &amp; EVENT MEDIA
              </span>
              <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Selected productions &amp;{" "}
                <span className="font-editorial font-normal italic text-[#FF9B6A]">
                  storyboards.
                </span>
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Filter creative productions"
              className="inline-flex flex-wrap gap-1 rounded-2xl border border-white/[0.09] bg-[#0D0A10] p-1 sm:rounded-full"
            >
              {ARCHIVE_FILTERS.map((cat) => {
                const active = archiveFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      playSfx("click");
                      setArchiveFilter(cat);
                    }}
                    className={cn(
                      "relative z-10 rounded-full px-3 py-1.5 font-mono text-[10px] transition-colors",
                      active
                        ? "font-semibold text-black"
                        : "text-zinc-400 hover:text-white"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="creator-archive-filter"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#FF7A45]"
                      />
                    )}
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout={!reduced}
            className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12"
          >
            <AnimatePresence mode="popLayout">
              {filteredArchive.map((proj, idx) => {
                const spanPattern = [
                  "lg:col-span-5",
                  "lg:col-span-7",
                  "lg:col-span-4",
                  "lg:col-span-4",
                  "lg:col-span-4",
                  "lg:col-span-12",
                ];
                const spanClass =
                  filteredArchive.length === 1
                    ? "lg:col-span-12"
                    : filteredArchive.length === 2
                    ? "lg:col-span-6"
                    : spanPattern[idx % spanPattern.length];

                return (
                  <motion.div
                    key={proj.id}
                    layout={!reduced}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                    animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: APPLE_EASE }}
                    className={cn("min-w-0", spanClass)}
                  >
                    <BentoSurface
                      theme="creator"
                      interactive
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect production storyboard: ${proj.title}`}
                      onClick={() => {
                        playSfx("click");
                        setSelectedProject(proj);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          playSfx("click");
                          setSelectedProject(proj);
                        }
                      }}
                      spotlightColor="rgba(255, 122, 69, 0.12)"
                      className="flex h-full flex-col justify-between p-5"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full border border-[#FF7A45]/30 bg-[#FF7A45]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#FF9B6A]">
                              {proj.category}
                            </span>
                            <span className="font-mono text-[10px] text-zinc-500">
                              {proj.year}
                            </span>
                          </div>
                          <BentoArrowBadge theme="creator" size="sm" />
                        </div>

                        <h4 className="mt-3 text-lg font-bold tracking-tight text-white">
                          {proj.title}
                        </h4>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                          {proj.summary}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3.5">
                        <span className="font-mono text-[10px] text-zinc-400">
                          {proj.highlightTag}
                        </span>
                        <span
                          className={cn(
                            "rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase",
                            STATUS_STYLE[proj.status]
                          )}
                        >
                          {proj.status}
                        </span>
                      </div>
                    </BentoSurface>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Embedded YouTube Player & Breakdown Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            key="yt-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVideo(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="yt-modal-title"
            className="fixed inset-0 z-[88] flex items-center justify-center bg-black/82 p-4 backdrop-blur-lg"
          >
            <motion.div
              key="yt-sheet"
              initial={
                reduced ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.96 }
              }
              animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={
                reduced ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.96 }
              }
              transition={{ duration: 0.28, ease: APPLE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-[28px] border border-white/15 bg-[#0D0A11] shadow-2xl"
            >
              <div
                className={cn(
                  "relative border-b border-white/10 bg-gradient-to-br p-6 sm:p-8",
                  VIDEO_THEMES[selectedVideo.index % VIDEO_THEMES.length].bg
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
                        YOUTUBE 0{selectedVideo.index + 1} ·{" "}
                        {selectedVideo.video.category}
                      </span>
                      <span
                        className={cn(
                          "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase",
                          STATUS_STYLE[selectedVideo.video.status]
                        )}
                      >
                        {selectedVideo.video.status}
                      </span>
                    </div>
                    <h3
                      id="yt-modal-title"
                      className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
                    >
                      {getTitle(selectedVideo.video)}
                    </h3>
                    <p className="mt-1.5 text-sm text-zinc-300">
                      {selectedVideo.video.tagline}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedVideo(null)}
                    aria-label="Close video breakdown"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/50 text-zinc-300 transition-colors hover:bg-white hover:text-black"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-7 p-6 sm:p-8">
                <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black">
                  <iframe
                    src={`https://www.youtube.com/embed/${selectedVideo.video.youtubeId}?rel=0`}
                    title={getTitle(selectedVideo.video)}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="h-full w-full"
                  />
                </div>

                <p className="text-sm leading-relaxed text-zinc-300">
                  {selectedVideo.video.description}
                </p>

                <div>
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                    STORYTELLING, SCRIPTING &amp; EDITING BREAKDOWN
                  </p>
                  <div className="divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-white/[0.02]">
                    {selectedVideo.video.scenes.map((item, i) => {
                      const open = openAccordion === i;
                      return (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => {
                            playSfx("click");
                            setOpenAccordion(open ? -1 : i);
                          }}
                          className="w-full px-5 py-3.5 text-left transition-colors hover:bg-white/[0.03]"
                        >
                          <div className="flex items-center justify-between gap-4">
                            <span className="flex items-center gap-3 text-sm font-medium text-white">
                              <span className="font-mono text-xs text-[#FF9B6A]">
                                {item.time}
                              </span>
                              <span>{item.label}</span>
                            </span>
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200",
                                open && "rotate-180 text-white"
                              )}
                            />
                          </div>
                          {open && (
                            <p className="mt-2 pl-12 text-xs text-zinc-400">
                              {item.caption}
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                  <a
                    href={selectedVideo.video.watchUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF9B6A] to-[#FF7A45] px-5 py-2.5 font-mono text-xs font-bold text-black transition-opacity hover:opacity-90"
                  >
                    <Youtube className="h-3.5 w-3.5" />
                    Watch on YouTube
                  </a>
                  <a
                    href={SITE_CONFIG.socials.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-xs text-white hover:bg-white/10"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open Channel
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Production Storyboard Modal (for CREATOR_PROJECTS) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="proj-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="creator-proj-title"
            className="fixed inset-0 z-[88] flex items-center justify-center bg-black/82 p-4 backdrop-blur-lg"
          >
            <motion.div
              key="proj-sheet"
              initial={
                reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }
              }
              animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={
                reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }
              }
              transition={{ duration: 0.26, ease: APPLE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-white/15 bg-[#0D0A11] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF9B6A]">
                    {selectedProject.category} · {selectedProject.format} ·{" "}
                    {selectedProject.year}
                  </span>
                  <h3
                    id="creator-proj-title"
                    className="mt-2 text-2xl font-bold text-white sm:text-3xl"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close storyboard"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/50 text-zinc-300 hover:bg-white hover:text-black"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                {selectedProject.summary}
              </p>

              {/* Storyboard beats */}
              <div className="mt-6 space-y-2.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                  SCENE STORYBOARD
                </p>
                {selectedProject.scenes.map((scene) => (
                  <div
                    key={scene.label}
                    className="rounded-2xl border border-white/[0.08] bg-black/45 p-4"
                  >
                    <div className="flex items-center gap-2.5 font-mono text-xs">
                      <span className="text-[#FF9B6A]">{scene.time}</span>
                      <span className="font-semibold text-white">
                        {scene.label}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-zinc-400">
                      {scene.caption}
                    </p>
                  </div>
                ))}
              </div>

              {/* Skills & Tools */}
              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-5">
                {selectedProject.skillsDemonstrated.map((sk) => (
                  <span
                    key={sk}
                    className="rounded-full border border-[#FF7A45]/25 bg-[#FF7A45]/10 px-3 py-1 font-mono text-[10px] text-[#FF9B6A]"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
