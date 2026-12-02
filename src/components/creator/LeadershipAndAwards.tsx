"use client";

import React from "react";
import { Award, Users, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import {
  ACHIEVEMENTS,
  LEADERSHIP_ROLES,
  MAJOR_EVENTS,
} from "@/data/portfolio";

export function LeadershipAndAwards() {
  return (
    <section id="creator-leadership" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#FF2E88]">
            <Users className="h-4 w-4" />
            06 // LEADERSHIP, EVENTS &amp; RECOGNITION
          </span>
          <h2 className="mt-2 font-display text-5xl tracking-wider text-white sm:text-6xl">
            NIAT MEDIA CLUB &amp;{" "}
            <span className="bg-gradient-to-r from-[#FF2E88] to-[#FF6B35] bg-clip-text text-transparent">
              ACHIEVEMENTS.
            </span>
          </h2>
        </div>

        {/* Leadership Roles + Major Events */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            {LEADERSHIP_ROLES.map((role) => (
              <div
                key={role.id}
                className="rounded-3xl border border-white/10 bg-[#120D10]/90 p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-[#FF2E88]/40 bg-[#FF2E88]/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#FF2E88]">
                    {role.role} · {role.year}
                  </span>
                  {role.highlight && (
                    <span className="font-mono text-xs text-[#FF6B35]">
                      {role.highlight}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-2xl font-bold text-white">
                  {role.organization}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
                  {role.responsibilities.map((r) => (
                    <li key={r} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B35]" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Major Campus Events Organized */}
          <div className="space-y-5 lg:col-span-5">
            {MAJOR_EVENTS.map((ev) => (
              <div
                key={ev.id}
                className="rounded-3xl border border-white/10 bg-[#140D12]/90 p-6"
              >
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#FF6B35]">
                  MAJOR EVENT ORGANIZED
                </p>
                <h3 className="mt-1.5 text-xl font-bold text-white">
                  {ev.name}
                </h3>
                <div className="mt-2 flex flex-wrap gap-3 font-mono text-[11px] text-zinc-400">
                  {ev.date && (
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#FF2E88]" />
                      {ev.date}
                    </span>
                  )}
                  {ev.venue && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#FF6B35]" />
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
                      <span className="text-[#FF2E88]">▹</span>
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
                {ev.budget && (
                  <p className="mt-3 font-mono text-[10px] text-zinc-500">
                    Coordination: {ev.budget}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* All 6 Real Achievements & Awards */}
        <div className="mt-10">
          <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FF6B35]">
            <Award className="h-4 w-4" />
            Awards, Recognition &amp; Creator Milestones
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#120D10]/90 p-5 transition-colors hover:border-[#FF2E88]/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
                    <span className="text-[#FF2E88]">{item.category}</span>
                    {item.year && (
                      <span className="text-zinc-500">{item.year}</span>
                    )}
                  </div>
                  <h4 className="mt-2 text-lg font-bold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
