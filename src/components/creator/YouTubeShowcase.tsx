"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  Play,
  X,
  Youtube,
} from "lucide-react";
import {
  ProjectStatus,
  SITE_CONFIG,
  YOUTUBE_VIDEOS,
  YouTubeVideoItem,
} from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import { SpotlightCard } from "@/components/ui/aceternity";
import { cn } from "@/lib/utils";

const STATUS_STYLE: Record<ProjectStatus, string> = {
  Completed: "border-emerald-400/35 bg-emerald-400/10 text-emerald-300",
  Ongoing: "border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#38BDF8]",
  Experimental: "border-purple-400/35 bg-purple-400/10 text-purple-300",
};

const VIDEO_THEMES = [
  {
    bg: "from-[#0A1419] via-[#090B0E] to-[#08090C]",
    spotlight: "rgba(56, 189, 248, 0.14)",
    accent: "#38BDF8",
  },
  {
    bg: "from-[#0A1815] via-[#090C0C] to-[#08090C]",
    spotlight: "rgba(52, 211, 153, 0.13)",
    accent: "#34D399",
  },
  {
    bg: "from-[#120D1F] via-[#0A0B0F] to-[#08090C]",
    spotlight: "rgba(167, 139, 250, 0.14)",
    accent: "#A78BFA",
  },
];

function VideoPreviewWindow({
  video,
  resolvedTitle,
  accent,
}: {
  video: YouTubeVideoItem;
  resolvedTitle: string;
  accent: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#06070A]/90 p-5 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1.5">
      {/* Studio window header matching BentoProjects */}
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
          {video.category}
        </span>
      </div>

      {/* 16:9 Real YouTube Thumbnail Preview */}
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/[0.07] bg-black">
        <Image
          src={video.thumbnail}
          alt={resolvedTitle}
          fill
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </span>
        </div>
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 font-mono text-[10px] text-zinc-300">
          <span className="rounded-md border border-white/15 bg-black/75 px-2 py-0.5 backdrop-blur-md">
            Click to Play Video
          </span>
          <span style={{ color: accent }}>YOUTUBE</span>
        </div>
      </div>

      {/* Bottom highlight strip */}
      <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/[0.06] pt-4">
        {video.highlights.map((h) => (
          <div key={h.label}>
            <p className="truncate font-mono text-xs font-semibold text-white">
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
 * Full-Width Editorial YouTube Showcase + Live Embedded Player Modal
 * matching Build's BentoProjects aesthetic.
 */
export function YouTubeShowcase() {
  const { playSfx } = useWorld();
  const [selected, setSelected] = useState<{
    video: YouTubeVideoItem;
    index: number;
  } | null>(null);
  const [openAccordion, setOpenAccordion] = useState<number>(0);
  const [titles, setTitles] = useState<Record<string, string>>({});

  // Fetch exact live titles from YouTube oEmbed when running in a browser with internet access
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

  const getTitle = (video: YouTubeVideoItem) => titles[video.id] || video.title;

  return (
    <section
      id="creator-videos"
      className="relative border-b border-white/[0.07] bg-[#060608] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">
              03 // FEATURED YOUTUBE VIDEOS
            </span>
            <h2 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Best YouTube{" "}
              <span className="text-[#38BDF8]">films &amp; videos.</span>
            </h2>
          </div>

          <a
            href={SITE_CONFIG.socials.youtube}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-xs text-zinc-200 transition-colors hover:border-white hover:bg-white hover:text-black"
          >
            <Youtube className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span>@Vijaykumar92vk</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Full-Width Atmospheric Editorial Cards matching BentoProjects */}
        <div className="space-y-6">
          {YOUTUBE_VIDEOS.map((video, idx) => {
            const theme = VIDEO_THEMES[idx % VIDEO_THEMES.length];
            const displayTitle = getTitle(video);

            return (
              <motion.div
                key={video.id}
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
                    setSelected({ video, index: idx });
                  }}
                  className={cn(
                    "cursor-pointer bg-gradient-to-br p-6 sm:p-9 lg:p-11",
                    theme.bg
                  )}
                >
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                    <div className="flex min-w-0 flex-col justify-between lg:col-span-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-xs tracking-[0.22em] text-zinc-500">
                            0{idx + 1} / 0{YOUTUBE_VIDEOS.length}
                          </span>
                          <span className="h-1 w-1 rounded-full bg-zinc-600" />
                          <span
                            className={cn(
                              "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider",
                              STATUS_STYLE[video.status]
                            )}
                          >
                            {video.status}
                          </span>
                          <span className="font-mono text-xs text-zinc-500">
                            {video.year}
                          </span>
                        </div>

                        <h3 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                          {displayTitle}
                        </h3>

                        <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base">
                          {video.description}
                        </p>

                        <div className="mt-6 flex flex-wrap gap-1.5">
                          {video.tools.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/[0.08] bg-black/40 px-3 py-1 font-mono text-[11px] text-zinc-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8 flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-xs text-white transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
                          <span>Watch Video &amp; Breakdown</span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                        <a
                          href={video.watchUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-black/40 px-4 py-2.5 font-mono text-xs text-zinc-300 transition-colors hover:border-[#38BDF8]/50 hover:text-white"
                        >
                          <Youtube className="h-3.5 w-3.5 text-[#38BDF8]" />
                          <span>YouTube</span>
                        </a>
                      </div>
                    </div>

                    <div className="min-w-0 lg:col-span-6">
                      <VideoPreviewWindow
                        video={video}
                        resolvedTitle={displayTitle}
                        accent={theme.accent}
                      />
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Embedded YouTube Player & Breakdown Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="yt-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[88] flex items-center justify-center bg-black/80 p-4 backdrop-blur-lg"
          >
            <motion.div
              key="yt-sheet"
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-[28px] border border-white/15 bg-[#090A0E] shadow-2xl"
            >
              <div
                className={cn(
                  "relative border-b border-white/10 bg-gradient-to-br p-6 sm:p-8",
                  VIDEO_THEMES[selected.index % VIDEO_THEMES.length].bg
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
                        YOUTUBE 0{selected.index + 1} · {selected.video.category}
                      </span>
                      <span
                        className={cn(
                          "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase",
                          STATUS_STYLE[selected.video.status]
                        )}
                      >
                        {selected.video.status}
                      </span>
                    </div>
                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
                      {getTitle(selected.video)}
                    </h3>
                    <p className="mt-1.5 text-sm text-zinc-300">
                      {selected.video.tagline}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close video breakdown"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/40 text-zinc-300 transition-colors hover:bg-white hover:text-black"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-7 p-6 sm:p-8">
                {/* Real YouTube Iframe Player */}
                <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black">
                  <iframe
                    src={`https://www.youtube.com/embed/${selected.video.youtubeId}?rel=0`}
                    title={getTitle(selected.video)}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="h-full w-full"
                  />
                </div>

                <p className="text-sm leading-relaxed text-zinc-300">
                  {selected.video.description}
                </p>

                <div>
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                    STORYTELLING, SCRIPTING &amp; EDITING BREAKDOWN
                  </p>
                  <div className="divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-white/[0.02]">
                    {selected.video.scenes.map((item, i) => {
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
                              <span className="font-mono text-xs text-[#38BDF8]">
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
                    href={selected.video.watchUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono text-xs font-semibold text-black transition-opacity hover:opacity-90"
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
    </section>
  );
}
