"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Printer, Mail, Github, MapPin, GraduationCap } from "lucide-react";
import { useWorld } from "@/context/WorldContext";
import { ACHIEVEMENTS, SITE_CONFIG } from "@/data/portfolio";

export function ResumeModal() {
  const { resumeOpen, setResumeOpen, mode } = useWorld();

  return (
    <AnimatePresence>
      {resumeOpen && (
        <motion.div
          key="resume-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setResumeOpen(false)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            key="resume-sheet"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0C0C10] p-6 text-zinc-200 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <span
                  className={
                    mode === "dev"
                      ? "font-mono text-[11px] uppercase tracking-[0.22em] text-[#CCFF00]"
                      : "font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF2E88]"
                  }
                >
                  CURRICULUM VITAE // 2026
                </span>
                <h3 className="mt-1 text-2xl font-bold text-white">
                  {SITE_CONFIG.name}
                </h3>
                <p className="text-sm text-zinc-400">
                  {SITE_CONFIG.resume.title}
                </p>
                <div className="mt-3 flex flex-wrap gap-3 font-mono text-xs text-zinc-400">
                  <span className="flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5" />
                    {SITE_CONFIG.email}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Github className="h-3.5 w-3.5" />
                    {SITE_CONFIG.githubUsername}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {SITE_CONFIG.location} ({SITE_CONFIG.timezoneLabel})
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 font-mono text-xs text-white transition-colors hover:bg-white/10"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  aria-label="Close resume modal"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 text-zinc-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                  Profile
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {SITE_CONFIG.positioningStatement}
                </p>
              </div>

              <div>
                <h4 className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-zinc-500">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Education
                </h4>
                <div className="mt-3 space-y-3">
                  {SITE_CONFIG.resume.education.map((edu) => (
                    <div
                      key={edu.degree}
                      className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h5 className="font-semibold text-white">
                          {edu.degree}
                        </h5>
                        <span className="font-mono text-xs text-zinc-400">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-zinc-400">
                        {edu.institution}
                      </p>
                      <ul className="mt-2.5 space-y-1 text-xs text-zinc-300">
                        {edu.highlights.map((h) => (
                          <li key={h} className="flex gap-2">
                            <span className="text-[#00E5FF]">▹</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                  Leadership &amp; Creator Experience
                </h4>
                <div className="mt-3 space-y-4">
                  {SITE_CONFIG.resume.experience.map((exp) => (
                    <div
                      key={exp.role}
                      className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h5 className="font-semibold text-white">{exp.role}</h5>
                        <span className="font-mono text-xs text-zinc-400">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400">{exp.org}</p>
                      <ul className="mt-2.5 space-y-1.5 text-xs text-zinc-300">
                        {exp.bullets.map((b) => (
                          <li key={b} className="flex gap-2">
                            <span className="text-[#CCFF00]">▹</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                    Technical Stack (Tiered)
                  </h4>
                  <div className="mt-2.5 space-y-1.5">
                    {SITE_CONFIG.resume.technicalStack.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[11px]"
                      >
                        <span className="text-zinc-200">{item.name}</span>
                        <span className="text-[10px] text-zinc-400">
                          {item.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                    Creative Stack &amp; Awards
                  </h4>
                  <div className="mt-2.5 space-y-1.5">
                    {SITE_CONFIG.resume.creativeStack.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[11px]"
                      >
                        <span className="text-zinc-200">{item.name}</span>
                        <span className="text-[10px] text-zinc-400">
                          {item.level}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {ACHIEVEMENTS.map((a) => (
                      <span
                        key={a.id}
                        className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                      >
                        {a.title}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
