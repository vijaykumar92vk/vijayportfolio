"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  GitCommitHorizontal,
  GitFork,
  Github,
  Star,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import {
  APPLE_EASE,
  BentoArrowBadge,
  BentoSurface,
  CountUpValue,
  Reveal,
  StaggerBento,
  StaggerTile,
} from "@/components/ui/motion";

interface GitHubData {
  source: "live" | "fallback";
  profile: {
    login: string;
    name: string;
    bio: string;
    publicRepos: number;
    followers: number;
    following: number;
    totalStars: number;
    htmlUrl: string;
  };
  repos: {
    id: number;
    name: string;
    description: string;
    url: string;
    stars: number;
    forks: number;
    language: string;
    updatedAt: string;
  }[];
  recentEvents: {
    id: string;
    type: string;
    repo: string;
    message: string;
    createdAt: string;
  }[];
  languages: { name: string; percent: number; color: string }[];
  contributions: { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }[][];
}

const LEVEL_COLORS: Record<number, string> = {
  0: "bg-white/[0.045]",
  1: "bg-[#CCFF00]/20",
  2: "bg-[#CCFF00]/42",
  3: "bg-[#CCFF00]/72",
  4: "bg-[#CCFF00]",
};

export function GitHubActivity() {
  const reduced = useReducedMotion();
  const [data, setData] = useState<GitHubData | null>(null);
  const [hoveredCell, setHoveredCell] = useState<{
    date: string;
    count: number;
  } | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/github")
      .then((res) => res.json())
      .then((json: GitHubData) => {
        if (active) setData(json);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="dev-github"
      className="relative bg-[#050608] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#CCFF00]">
              05 // LIVE GITHUB TELEMETRY
            </span>
            <h2 className="mt-2.5 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Shipping in{" "}
              <span className="text-[#00E5FF]">public.</span>
            </h2>
          </div>

          <a
            href={data?.profile.htmlUrl || SITE_CONFIG.socials.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs text-zinc-200 transition-colors hover:border-[#CCFF00] hover:bg-[#CCFF00] hover:text-black"
          >
            <Github className="h-3.5 w-3.5" />
            <span>@{SITE_CONFIG.githubUsername}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </Reveal>

        {/* Bento KPI Row */}
        <StaggerBento className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <StaggerTile>
            <BentoSurface theme="dev" className="p-5">
              <div className="font-sans text-3xl font-bold text-white sm:text-4xl">
                <CountUpValue value={data ? data.profile.publicRepos : 12} />
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                Public Repos
              </div>
            </BentoSurface>
          </StaggerTile>

          <StaggerTile>
            <BentoSurface theme="dev" className="p-5">
              <div className="font-sans text-3xl font-bold text-white sm:text-4xl">
                <CountUpValue value={data ? data.profile.totalStars : 16} />
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                Total Stars
              </div>
            </BentoSurface>
          </StaggerTile>

          <StaggerTile>
            <BentoSurface theme="dev" className="p-5">
              <div className="font-sans text-3xl font-bold text-white sm:text-4xl">
                <CountUpValue value={data ? data.profile.followers : 24} />
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                Followers
              </div>
            </BentoSurface>
          </StaggerTile>

          <StaggerTile>
            <BentoSurface
              theme="dev"
              spotlightColor="rgba(52, 211, 153, 0.14)"
              className="p-5"
            >
              <div className="flex items-center gap-2 font-mono text-base font-bold text-emerald-300 sm:text-lg">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                <span>{data?.source === "live" ? "Live API" : "Active"}</span>
              </div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                Sync Status
              </div>
            </BentoSurface>
          </StaggerTile>
        </StaggerBento>

        {/* Heatmap + Recent Pushes Bento Row */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          <BentoSurface
            theme="dev"
            hoverLift={false}
            spotlightColor="rgba(204, 255, 0, 0.09)"
            className="p-6 lg:col-span-8"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                26-Week Contribution Pulse
              </span>
              <span className="rounded-full border border-white/10 bg-black/50 px-3 py-1 font-mono text-[11px] text-[#CCFF00]">
                {hoveredCell
                  ? `${hoveredCell.count} commits on ${hoveredCell.date}`
                  : "Hover or focus cells to inspect"}
              </span>
            </div>

            <div className="overflow-x-auto pb-2">
              <div className="inline-flex gap-1.5">
                {(data?.contributions || []).map((week, wi) => (
                  <div key={wi} className="flex flex-col gap-1.5">
                    {week.map((day) => (
                      <button
                        key={day.date}
                        type="button"
                        aria-label={`${day.count} commits on ${day.date}`}
                        onMouseEnter={() =>
                          setHoveredCell({ date: day.date, count: day.count })
                        }
                        onFocus={() =>
                          setHoveredCell({ date: day.date, count: day.count })
                        }
                        onMouseLeave={() => setHoveredCell(null)}
                        onBlur={() => setHoveredCell(null)}
                        className={`h-3.5 w-3.5 rounded-[4px] transition-transform hover:scale-125 focus-visible:scale-125 ${LEVEL_COLORS[day.level]}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Animated Language Distribution Bar */}
            <div className="mt-6 border-t border-white/[0.07] pt-5">
              <div className="mb-2.5 flex h-2 w-full overflow-hidden rounded-full bg-white/[0.05]">
                {(data?.languages || []).map((lang, i) => (
                  <motion.div
                    key={lang.name}
                    initial={{ width: reduced ? `${lang.percent}%` : 0 }}
                    whileInView={{ width: `${lang.percent}%` }}
                    viewport={{ once: true }}
                    transition={{
                      duration: reduced ? 0 : 0.75,
                      delay: reduced ? 0 : i * 0.08,
                      ease: APPLE_EASE,
                    }}
                    style={{ backgroundColor: lang.color }}
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-4 font-mono text-[11px] text-zinc-400">
                {(data?.languages || []).map((lang) => (
                  <span key={lang.name} className="flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: lang.color }}
                    />
                    {lang.name}{" "}
                    <span className="text-zinc-500">{lang.percent}%</span>
                  </span>
                ))}
              </div>
            </div>
          </BentoSurface>

          <BentoSurface
            theme="dev"
            hoverLift={false}
            spotlightColor="rgba(0, 229, 255, 0.1)"
            className="p-6 lg:col-span-4"
          >
            <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00E5FF]">
              <GitCommitHorizontal className="h-4 w-4" />
              Recent Push Activity
            </h3>
            <div className="mt-4 space-y-3">
              {(data?.recentEvents || []).map((ev, idx) => (
                <div
                  key={ev.id}
                  className="relative rounded-2xl border border-white/[0.07] bg-black/45 p-3.5 transition-colors hover:border-white/15"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate font-mono text-[11px] font-semibold text-white">
                      {ev.repo}
                    </p>
                    <span className="font-mono text-[9px] text-[#CCFF00]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-zinc-400">
                    {ev.message}
                  </p>
                </div>
              ))}
            </div>
          </BentoSurface>
        </div>

        {/* Top Repositories Bento Grid */}
        <StaggerBento className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {(data?.repos || []).map((repo) => (
            <StaggerTile key={repo.id}>
              <a
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="group block h-full rounded-[28px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CCFF00]"
              >
                <BentoSurface
                  theme="dev"
                  spotlightColor="rgba(204, 255, 0, 0.09)"
                  className="flex h-full flex-col justify-between p-5 sm:p-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <span className="inline-block rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-[#00E5FF]">
                          {repo.language}
                        </span>
                        <h4 className="mt-2.5 truncate font-mono text-base font-semibold text-white transition-colors group-hover:text-[#CCFF00]">
                          {repo.name}
                        </h4>
                      </div>
                      <BentoArrowBadge theme="dev" size="sm" />
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      {repo.description}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-4 border-t border-white/[0.06] pt-3.5 font-mono text-xs text-zinc-400">
                    <span className="flex items-center gap-1.5">
                      <Star className="h-3.5 w-3.5 text-[#CCFF00]" />
                      {repo.stars}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <GitFork className="h-3.5 w-3.5 text-zinc-400" />
                      {repo.forks}
                    </span>
                  </div>
                </BentoSurface>
              </a>
            </StaggerTile>
          ))}
        </StaggerBento>
      </div>
    </section>
  );
}
