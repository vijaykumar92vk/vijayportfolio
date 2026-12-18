"use client";

import React from "react";
import { Award, Calendar, CheckCircle2, MapPin, Trophy, Users } from "lucide-react";
import {
  ACHIEVEMENTS,
  LEADERSHIP_ROLES,
  MAJOR_EVENTS,
} from "@/data/portfolio";
import { SpotlightCard } from "@/components/ui/aceternity";

export function LeadershipAndAwards() {
  const featuredAwardIds = new Set([
    "grit-2026",
    "outreach-excellence",
    "strategic-leadership-award",
  ]);

  return (
    <section
      id="creator-leadership"
      className="relative bg-[#060608] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">
              <Users className="h-3.5 w-3.5 text-[#38BDF8]" />
              09 // LEADERSHIP, CAMPUS PAGES &amp; AWARDS
            </span>
            <h2 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Media Club,{" "}
              <span className="text-[#38BDF8]">strategy &amp; awards.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Leading the NIAT Mangalore Media Club as President, handling
            campus media pages, and hosting content &amp; communication events.
          </p>
        </div>

        {/* Leadership Roles + Major Events */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            {LEADERSHIP_ROLES.map((role) => (
              <SpotlightCard
                key={role.id}
                spotlightColor="rgba(56, 189, 248, 0.1)"
                className="p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#38BDF8]">
                    {role.role} · {role.year}
                  </span>
                  {role.highlight && (
                    <span className="font-mono text-xs text-emerald-300">
                      {role.highlight}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-2xl font-bold tracking-tight text-white">
                  {role.organization}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
                  {role.responsibilities.map((r) => (
                    <li key={r} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            ))}
          </div>

          {/* Major Campus Events Covered & Conducted */}
          <div className="space-y-5 lg:col-span-5">
            {MAJOR_EVENTS.map((ev) => (
              <SpotlightCard
                key={ev.id}
                spotlightColor="rgba(255, 255, 255, 0.08)"
                className="p-6"
              >
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#38BDF8]">
                  EVENT COVERED &amp; CONDUCTED
                </p>
                <h3 className="mt-1.5 text-xl font-bold tracking-tight text-white">
                  {ev.name}
                </h3>
                <div className="mt-2 flex flex-wrap gap-3 font-mono text-[11px] text-zinc-400">
                  {ev.date && (
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#38BDF8]" />
                      {ev.date}
                    </span>
                  )}
                  {ev.venue && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-zinc-400" />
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
                      <span className="text-[#38BDF8]">→</span>
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
                {ev.budget && (
                  <p className="mt-3 font-mono text-[10px] text-zinc-500">
                    Coordination: {ev.budget}
                  </p>
                )}
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* Awards Section */}
        <div className="mt-14">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
              <Award className="h-4 w-4" />
              Awards &amp; Recognition
            </div>
            <span className="font-mono text-[11px] text-zinc-500">
              GRIT Content Creator · Outreach Excellence · Strategic Leadership
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ACHIEVEMENTS.map((item) => {
              const isHighlighted = featuredAwardIds.has(item.id);
              return (
                <SpotlightCard
                  key={item.id}
                  spotlightColor={
                    isHighlighted
                      ? "rgba(56, 189, 248, 0.16)"
                      : "rgba(255, 255, 255, 0.08)"
                  }
                  className={
                    isHighlighted
                      ? "border-[#38BDF8]/30 bg-gradient-to-b from-[#0C141D] to-[#090A0D] p-5"
                      : "p-5"
                  }
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
                    <span className="inline-flex items-center gap-1.5 text-[#38BDF8]">
                      {isHighlighted && <Trophy className="h-3 w-3" />}
                      {item.category}
                    </span>
                    {item.year && (
                      <span className="text-zinc-500">{item.year}</span>
                    )}
                  </div>
                  <h4 className="mt-2.5 text-lg font-bold tracking-tight text-white">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                    {item.detail}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
