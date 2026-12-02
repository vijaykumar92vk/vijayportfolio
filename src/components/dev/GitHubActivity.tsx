"use client";

import React, { useEffect, useState } from "react";
import {
  Github,
  Star,
  GitFork,
  GitCommitHorizontal,
  ArrowUpRight,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { SpotlightCard } from "@/components/ui/aceternity";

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
  1: "bg-[#38BDF8]/25",
  2: "bg-[#38BDF8]/45",
  3: "bg-[#38BDF8]/75",
  4: "bg-white",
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
    <section
      id="dev-github"
      className="relative bg-[#060608] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">
              05 // LIVE GITHUB ACTIVITY
            </span>
            <h2 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Shipping in{" "}
              <span className="text-[#38BDF8]">public.</span>
            </h2>
          </div>

          <a
            href={data?.profile.htmlUrl || SITE_CONFIG.socials.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-xs text-zinc-200 transition-colors hover:border-white hover:bg-white hover:text-black"
          >
            <Github className="h-3.5 w-3.5" />
            <span>@{SITE_CONFIG.githubUsername}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Clean Stats Row */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            {
              label: "Public Repos",
              value: data ? String(data.profile.publicRepos) : "12",
            },
            {
              label: "Total Stars",
              value: data ? String(data.profile.totalStars) : "16",
            },
            {
              label: "Followers",
              value: data ? String(data.profile.followers) : "24",
            },
            {
              label: "Sync Status",
              value: data?.source === "live" ? "Live API" : "Active",
              pulse: true,
            },
          ].map((stat) => (
            <SpotlightCard key={stat.label} className="p-5">
              <div className="flex items-center gap-2 font-sans text-2xl font-bold text-white sm:text-3xl">
                {stat.pulse && (
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                )}
                <span className={stat.pulse ? "font-mono text-base text-emerald-300" : ""}>
                  {stat.value}
                </span>
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                {stat.label}
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Heatmap + Recent Pushes */}
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <SpotlightCard className="p-6 lg:col-span-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                26-Week Contribution Pulse
              </span>
              <span className="font-mono text-xs text-[#38BDF8]">
                {hoveredCell
                  ? `${hoveredCell.count} commits on ${hoveredCell.date}`
                  : "Hover cells to inspect"}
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

            <div className="mt-6 border-t border-white/[0.07] pt-5">
              <div className="mb-2 flex h-1.5 w-full overflow-hidden rounded-full bg-white/5">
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
          </SpotlightCard>

          <SpotlightCard className="p-6 lg:col-span-4">
            <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
              <GitCommitHorizontal className="h-4 w-4" />
              Recent Push Activity
            </h3>
            <div className="mt-4 space-y-3">
              {(data?.recentEvents || []).map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3.5"
                >
                  <p className="truncate font-mono text-[11px] text-white">
                    {ev.repo}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-zinc-400">
                    {ev.message}
                  </p>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>

        {/* Clean Top Repositories */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {(data?.repos || []).map((repo) => (
            <a
              key={repo.id}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="group block"
            >
              <SpotlightCard className="flex h-full flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-mono text-sm font-semibold text-white group-hover:text-[#38BDF8]">
                      {repo.name}
                    </h4>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-zinc-300">
                      {repo.language}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                    {repo.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-4 font-mono text-xs text-zinc-400">
                  <span className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-zinc-300" />
                    {repo.stars}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="h-3.5 w-3.5 text-zinc-400" />
                    {repo.forks}
                  </span>
                </div>
              </SpotlightCard>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
