"use client";

import React from "react";
import {
  Award,
  Calendar,
  CheckCircle2,
  MapPin,
  Trophy,
  Users,
} from "lucide-react";
import {
  ACHIEVEMENTS,
  LEADERSHIP_ROLES,
  MAJOR_EVENTS,
} from "@/data/portfolio";
import {
  BentoSurface,
  Reveal,
  StaggerBento,
  StaggerTile,
} from "@/components/ui/motion";
import { cn } from "@/lib/utils";

export function LeadershipAndAwards() {
  const featuredAwardIds = new Set([
    "grit-2026",
    "outreach-excellence",
    "strategic-leadership-award",
  ]);

  const leadRole = LEADERSHIP_ROLES[0];
  const reachRole = LEADERSHIP_ROLES[1];
  const awsRole = LEADERSHIP_ROLES[2];

  return (
    <section
      id="creator-leadership"
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-[#FF9B6A]">
              <Users className="h-3.5 w-3.5" />
              09 // LEADERSHIP, CAMPUS PAGES &amp; AWARDS
            </span>
            <h2 className="mt-2.5 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Media Club,{" "}
              <span className="font-editorial font-normal italic text-[#FF9B6A]">
                strategy &amp; awards.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Leading the NIAT Mangalore Media Club as President, managing campus
            media pages, and hosting content &amp; communication events.
          </p>
        </Reveal>

        {/* Asymmetric Leadership & Campus Events Bento Grid */}
        <StaggerBento className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Row 1: President Lead Tile (7 cols) + Reach Strategist Tile (5 cols) */}
          {leadRole && (
            <StaggerTile className="lg:col-span-7">
              <BentoSurface
                theme="creator"
                spotlightColor="rgba(255, 122, 69, 0.14)"
                className="flex h-full flex-col justify-between bg-gradient-to-br from-[#201218] via-[#110C13] to-[#08070B] p-6 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-[#FF7A45]/40 bg-[#FF7A45]/12 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#FF9B6A]">
                      {leadRole.role} · {leadRole.year}
                    </span>
                    {leadRole.highlight && (
                      <span className="font-mono text-[11px] text-amber-200">
                        {leadRole.highlight}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {leadRole.organization}
                  </h3>
                  <ul className="mt-5 space-y-3 text-sm text-zinc-200">
                    {leadRole.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9B6A]" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </BentoSurface>
            </StaggerTile>
          )}

          {reachRole && (
            <StaggerTile className="lg:col-span-5">
              <BentoSurface
                theme="creator"
                spotlightColor="rgba(255, 59, 127, 0.15)"
                className="flex h-full flex-col justify-between p-6 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-[#FF3B7F]/35 bg-[#FF3B7F]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-rose-300">
                      {reachRole.role}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-400">
                      {reachRole.year}
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-bold tracking-tight text-white">
                    {reachRole.organization}
                  </h3>
                  {reachRole.highlight && (
                    <div className="mt-4 rounded-2xl border border-[#FF7A45]/25 bg-[#FF7A45]/[0.08] px-4 py-3 font-mono text-sm font-bold text-[#FF9B6A]">
                      {reachRole.highlight}
                    </div>
                  )}
                  <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
                    {reachRole.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF3B7F]" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </BentoSurface>
            </StaggerTile>
          )}

          {/* Row 2: AWS Student Builder Group + 2 Major Events (4 + 4 + 4) */}
          {awsRole && (
            <StaggerTile className="lg:col-span-4">
              <BentoSurface
                theme="creator"
                spotlightColor="rgba(255, 122, 69, 0.1)"
                className="flex h-full flex-col justify-between p-6"
              >
                <div>
                  <span className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#FF9B6A]">
                    {awsRole.role}
                  </span>
                  <h3 className="mt-3 text-xl font-bold tracking-tight text-white">
                    {awsRole.organization}
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-zinc-300">
                    {awsRole.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <span className="text-[#FF7A45]">→</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {awsRole.highlight && (
                  <p className="mt-4 border-t border-white/[0.07] pt-3 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                    {awsRole.highlight}
                  </p>
                )}
              </BentoSurface>
            </StaggerTile>
          )}

          {MAJOR_EVENTS.map((ev) => (
            <StaggerTile key={ev.id} className="lg:col-span-4">
              <BentoSurface
                theme="creator"
                spotlightColor="rgba(255, 255, 255, 0.08)"
                className="flex h-full flex-col justify-between p-6"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#FF9B6A]">
                    EVENT COVERED &amp; CONDUCTED
                  </p>
                  <h3 className="mt-2 text-xl font-bold tracking-tight text-white">
                    {ev.name}
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-3 font-mono text-[10px] text-zinc-400">
                    {ev.date && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-[#FF9B6A]" />
                        {ev.date}
                      </span>
                    )}
                    {ev.venue && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-zinc-400" />
                        {ev.venue}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-300">
                    {ev.summary}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-xs text-zinc-400">
                    {ev.activities.map((a) => (
                      <li key={a} className="flex gap-2">
                        <span className="text-[#FF7A45]">→</span>
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {ev.budget && (
                  <p className="mt-4 border-t border-white/[0.07] pt-3 font-mono text-[10px] text-zinc-500">
                    Coordination: {ev.budget}
                  </p>
                )}
              </BentoSurface>
            </StaggerTile>
          ))}
        </StaggerBento>

        {/* Awards Bento Wall */}
        <div className="mt-14">
          <Reveal className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FF9B6A]">
              <Award className="h-4 w-4" />
              Awards &amp; Recognition
            </div>
            <span className="font-mono text-[11px] text-zinc-400">
              GRIT Content Creator · Outreach Excellence · Strategic Leadership
            </span>
          </Reveal>

          <StaggerBento className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ACHIEVEMENTS.map((item) => {
              const isHighlighted = featuredAwardIds.has(item.id);
              return (
                <StaggerTile key={item.id}>
                  <BentoSurface
                    theme="creator"
                    spotlightColor={
                      isHighlighted
                        ? "rgba(253, 230, 138, 0.18)"
                        : "rgba(255, 122, 69, 0.1)"
                    }
                    className={cn(
                      "flex h-full flex-col justify-between p-5 sm:p-6",
                      isHighlighted &&
                        "border-amber-200/30 bg-gradient-to-br from-[#221614] via-[#130E13] to-[#0A080D]"
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5",
                            isHighlighted ? "text-amber-200" : "text-[#FF9B6A]"
                          )}
                        >
                          {isHighlighted && <Trophy className="h-3.5 w-3.5" />}
                          {item.category}
                        </span>
                        {item.year && (
                          <span className="text-zinc-500">{item.year}</span>
                        )}
                      </div>
                      <h4 className="mt-3 text-lg font-bold tracking-tight text-white">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                        {item.detail}
                      </p>
                    </div>
                  </BentoSurface>
                </StaggerTile>
              );
            })}
          </StaggerBento>
        </div>
      </div>
    </section>
  );
}
