"use client";

import React, { useEffect, useState } from "react";
import {
  Github,
  Star,
  GitFork,
  GitCommitHorizontal,
  ExternalLink,
  Activity,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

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
  0: "bg-white/[0.04]",
  1: "bg-[#CCFF00]/25",
  2: "bg-[#CCFF00]/45",
  3: "bg-[#CCFF00]/75",
  4: "bg-[#CCFF00]",
};

export function GitHubActivity() {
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
    <section id="dev-github" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#CCFF00]">
              <Activity className="h-4 w-4" />
              05 // LIVE GITHUB TELEMETRY
            </span>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Shipping in{" "}
              <span className="text-[#00E5FF]">public.</span>
            </h2>
          </div>

          <a
            href={data?.profile.htmlUrl || SITE_CONFIG.socials.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs text-white transition-colors hover:border-[#CCFF00]/50 hover:text-[#CCFF00]"
          >
            <Github className="h-4 w-4" />@{SITE_CONFIG.githubUsername}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Status + Metrics Row */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            {
              label: "Public Repos",
              value: data ? String(data.profile.publicRepos) : "28",
            },
            {
              label: "Total Stars",
              value: data ? String(data.profile.totalStars) : "184",
            },
            {
              label: "Followers",
              value: data ? String(data.profile.followers) : "142",
            },
            {
              label: "API Telemetry",
              value: data?.source === "live" ? "LIVE SYNC" : "ACTIVE",
              pulse: true,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-[#0A0D0F]/90 p-5"
            >
              <div className="flex items-center gap-2 font-mono text-2xl font-bold text-white sm:text-3xl">
                {stat.pulse && (
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#CCFF00]" />
                )}
                <span className={stat.pulse ? "text-[#CCFF00] text-lg" : ""}>
                  {stat.value}
                </span>
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Contribution Heatmap + Language Bar */}
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="rounded-3xl border border-white/10 bg-[#0A0D0F]/90 p-6 lg:col-span-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                26-Week Contribution Pulse
              </span>
              <span className="font-mono text-xs text-[#CCFF00]">
                {hoveredCell
                  ? `${hoveredCell.count} commits on ${hoveredCell.date}`
                  : "Hover cells to inspect daily velocity"}
              </span>
            </div>

            <div className="overflow-x-auto pb-2">
              <div className="inline-flex gap-1.5">
                {(data?.contributions || []).map((week, wi) => (
                  <div key={wi} className="flex flex-col gap-1.5">
                    {week.map((day) => (
                      <div
                        key={day.date}
                        onMouseEnter={() =>
                          setHoveredCell({ date: day.date, count: day.count })
                        }
                        onMouseLeave={() => setHoveredCell(null)}
                        className={`h-3.5 w-3.5 rounded-[3px] transition-transform hover:scale-125 ${LEVEL_COLORS[day.level]}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Language Distribution */}
            <div className="mt-6 border-t border-white/10 pt-5">
              <div className="mb-2 flex h-2 w-full overflow-hidden rounded-full bg-white/5">
                {(data?.languages || []).map((lang) => (
                  <div
                    key={lang.name}
                    style={{
                      width: `${lang.percent}%`,
                      backgroundColor: lang.color,
                    }}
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
          </div>

          {/* Recent Commits Stream */}
          <div className="rounded-3xl border border-white/10 bg-[#0A0D0F]/90 p-6 lg:col-span-4">
            <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00E5FF]">
              <GitCommitHorizontal className="h-4 w-4" />
              Recent Push Activity
            </h3>
            <div className="mt-4 space-y-3.5">
              {(data?.recentEvents || []).map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-xl border border-white/5 bg-white/[0.02] p-3"
                >
                  <p className="truncate font-mono text-[11px] text-[#CCFF00]">
                    {ev.repo}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-zinc-300">
                    {ev.message}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Repositories */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {(data?.repos || []).map((repo) => (
            <a
              key={repo.id}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0A0D0F]/90 p-5 transition-all hover:border-[#CCFF00]/45"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-mono text-sm font-bold text-white group-hover:text-[#CCFF00]">
                    {repo.name}
                  </h4>
                  <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-zinc-300">
                    {repo.language}
                  </span>
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                  {repo.description}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-4 font-mono text-xs text-zinc-400">
                <span className="flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 text-[#CCFF00]" />
                  {repo.stars}
                </span>
                <span className="flex items-center gap-1">
                  <GitFork className="h-3.5 w-3.5 text-[#00E5FF]" />
                  {repo.forks}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
