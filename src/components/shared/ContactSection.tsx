"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Copy,
  Check,
  Clock,
  Send,
  ArrowRight,
  ArrowLeft,
  Terminal,
  Clapperboard,
  Sparkles,
  Github,
  Youtube,
  Instagram,
  Linkedin,
  Mail,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { useWorld } from "@/context/WorldContext";
import { Magnetic } from "@/components/ui/Magnetic";
import { cn } from "@/lib/utils";

type TrackChoice = "build" | "create" | "both";

export function ContactSection() {
  const { mode, playSfx } = useWorld();
  const [copied, setCopied] = useState(false);
  const [liveTime, setLiveTime] = useState("--:--:--");

  // Multi-step interactive brief form state
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [track, setTrack] = useState<TrackChoice>("both");
  const [engagement, setEngagement] = useState("Internship / Role");
  const [brief, setBrief] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Active IST Live Clock
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: SITE_CONFIG.timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date());
        setLiveTime(formatted);
      } catch {
        setLiveTime(new Date().toLocaleTimeString());
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(SITE_CONFIG.email).catch(() => {});
    playSfx("copy");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    playSfx("konami");
    setSubmitted(true);
    confetti({
      particleCount: 65,
      spread: 68,
      origin: { y: 0.72 },
      colors:
        mode === "dev"
          ? ["#CCFF00", "#00E5FF", "#FFFFFF"]
          : ["#FF2E88", "#FF6B35", "#FFFFFF"],
    });
  };

  const accentText = mode === "dev" ? "text-[#CCFF00]" : "text-[#FF9B6A]";
  const accentBtn =
    mode === "dev"
      ? "bg-[#CCFF00] text-black hover:shadow-dev-glow"
      : "bg-gradient-to-r from-[#FF9B6A] to-[#FF7A45] text-black hover:shadow-sunset-glow";

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/10 py-24 sm:py-32"
    >
      {/* Ambient glow */}
      <div
        className={cn(
          "pointer-events-none absolute left-1/2 top-0 h-72 w-[36rem] -translate-x-1/2 rounded-full blur-[150px]",
          mode === "dev" ? "bg-[#CCFF00]/12" : "bg-[#FF7A45]/14"
        )}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: CTA, Copy Email, Live Clock */}
          <div className="flex min-w-0 flex-col justify-between lg:col-span-5">
            <div>
              <span
                className={cn(
                  "inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em]",
                  accentText
                )}
              >
                <Sparkles className="h-4 w-4" />
                LET&apos;S COLLABORATE
              </span>
              <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-6xl">
                Ready to build{" "}
                <span className={accentText}>or create</span> something iconic?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                {SITE_CONFIG.positioningStatement}
              </p>

              {/* Magnetic Quick Copy Email Button */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Magnetic strength={0.25}>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={cn(
                      "inline-flex items-center gap-2.5 rounded-2xl px-6 py-4 font-mono text-xs font-bold uppercase tracking-wider transition-all",
                      accentBtn
                    )}
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" />
                        Email Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        {SITE_CONFIG.email}
                      </>
                    )}
                  </button>
                </Magnetic>
              </div>
            </div>

            {/* Live Timezone Clock + Socials */}
            <div className="mt-10 space-y-4">
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
                <div className="flex items-center gap-3">
                  <Clock className={cn("h-5 w-5", accentText)} />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                      LOCAL TIME ({SITE_CONFIG.location} ·{" "}
                      {SITE_CONFIG.timezoneLabel})
                    </p>
                    <p className="font-mono text-lg font-bold text-white tabular-nums">
                      {liveTime}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-semibold text-emerald-400">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  ONLINE
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { label: "GitHub", href: SITE_CONFIG.socials.github, icon: Github },
                  { label: "YouTube", href: SITE_CONFIG.socials.youtube, icon: Youtube },
                  { label: "Instagram", href: SITE_CONFIG.socials.instagram, icon: Instagram },
                  { label: "LinkedIn", href: SITE_CONFIG.socials.linkedin, icon: Linkedin },
                  { label: "Email", href: `mailto:${SITE_CONFIG.email}`, icon: Mail },
                ].map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-xs text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {s.label}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Multi-Step Contact Form */}
          <div className="min-w-0 lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-[#0B0C10]/95 p-6 shadow-2xl sm:p-8">
              {/* Step progress header */}
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  {[1, 2, 3].map((n) => (
                    <span
                      key={n}
                      className={cn(
                        "flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-bold transition-colors",
                        step >= n
                          ? mode === "dev"
                            ? "bg-[#CCFF00] text-black"
                            : "bg-[#FF7A45] text-black"
                          : "border border-white/15 text-zinc-500"
                      )}
                    >
                      {n}
                    </span>
                  ))}
                </div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                  {submitted
                    ? "TRANSMISSION COMPLETE"
                    : step === 1
                    ? "STEP 01 // CHOOSE MISSION"
                    : step === 2
                    ? "STEP 02 // SCOPE & BUDGET"
                    : "STEP 03 // YOUR DETAILS"}
                </span>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center"
                >
                  <div
                    className={cn(
                      "mx-auto flex h-16 w-16 items-center justify-center rounded-2xl",
                      mode === "dev"
                        ? "bg-[#CCFF00]/15 text-[#CCFF00]"
                        : "bg-[#FF7A45]/15 text-[#FF9B6A]"
                    )}
                  >
                    <Check className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-white">
                    Brief Locked In, {name}!
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-zinc-400">
                    Your <span className="uppercase text-white">{track}</span>{" "}
                    inquiry ({engagement}) is queued. Expect a reply at{" "}
                    <span className="text-white">{email}</span> soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setStep(1);
                      setBrief("");
                    }}
                    className="mt-6 rounded-xl border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs text-zinc-300 hover:text-white"
                  >
                    Send Another Brief
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div
                        key="step-1"
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        className="space-y-4"
                      >
                        <p className="text-sm font-medium text-zinc-200">
                          Which world are we partnering in?
                        </p>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                          {[
                            {
                              id: "build" as const,
                              title: "BUILD (Dev)",
                              desc: "Web apps, Next.js, interactive UI",
                              icon: Terminal,
                            },
                            {
                              id: "create" as const,
                              title: "CREATE (Media)",
                              desc: "Edits, showreels, thumbnails, reels",
                              icon: Clapperboard,
                            },
                            {
                              id: "both" as const,
                              title: "BOTH WORLDS",
                              desc: "Full product + launch visuals",
                              icon: Sparkles,
                            },
                          ].map((opt) => {
                            const Icon = opt.icon;
                            const active = track === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => {
                                  playSfx("click");
                                  setTrack(opt.id);
                                }}
                                className={cn(
                                  "flex flex-col items-start rounded-2xl border p-4 text-left transition-all",
                                  active
                                    ? mode === "dev"
                                      ? "border-[#CCFF00] bg-[#CCFF00]/10"
                                      : "border-[#FF7A45] bg-[#FF7A45]/12"
                                    : "border-white/10 bg-white/[0.02] hover:border-white/25"
                                )}
                              >
                                <Icon className={cn("h-5 w-5", active ? accentText : "text-zinc-400")} />
                                <span className="mt-3 font-mono text-xs font-bold text-white">
                                  {opt.title}
                                </span>
                                <span className="mt-1 text-[11px] text-zinc-400">
                                  {opt.desc}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        <div className="flex justify-end pt-4">
                          <button
                            type="button"
                            onClick={() => {
                              playSfx("click");
                              setStep(2);
                            }}
                            className={cn(
                              "inline-flex items-center gap-2 rounded-xl px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider",
                              accentBtn
                            )}
                          >
                            Next Step
                            <ArrowRight className="h-4 w-4" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step-2"
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        className="space-y-5"
                      >
                        <div>
                          <label className="block font-mono text-xs uppercase tracking-wider text-zinc-400">
                            Collaboration Type
                          </label>
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {[
                              "Internship / Role",
                              "Web / Tech Project",
                              "Video / Reels Collab",
                              "Event / Media",
                            ].map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => {
                                  playSfx("click");
                                  setEngagement(opt);
                                }}
                                className={cn(
                                  "rounded-xl border px-3.5 py-2 font-mono text-xs transition-colors",
                                  engagement === opt
                                    ? mode === "dev"
                                      ? "border-[#CCFF00] bg-[#CCFF00] font-bold text-black"
                                      : "border-[#FF7A45] bg-[#FF7A45] font-bold text-black"
                                    : "border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25"
                                )}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="contact-brief"
                            className="block font-mono text-xs uppercase tracking-wider text-zinc-400"
                          >
                            Project Vision &amp; Timeline
                          </label>
                          <textarea
                            id="contact-brief"
                            rows={4}
                            value={brief}
                            onChange={(e) => setBrief(e.target.value)}
                            placeholder="Tell me what we're building or shooting, target launch date, and links..."
                            className="mt-2 w-full rounded-2xl border border-white/10 bg-black/50 p-4 text-sm text-white placeholder:text-zinc-600 focus:border-white/30 focus:outline-none"
                          />
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-4 py-2.5 font-mono text-xs text-zinc-400 hover:text-white"
                          >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            Back
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              playSfx("click");
                              setStep(3);
                            }}
                            className={cn(
                              "inline-flex items-center gap-2 rounded-xl px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider",
                              accentBtn
                            )}
                          >
                            Final Step
                            <ArrowRight className="h-4 w-4" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div
                        key="step-3"
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        className="space-y-4"
                      >
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="contact-name"
                              className="block font-mono text-xs uppercase tracking-wider text-zinc-400"
                            >
                              Your Name
                            </label>
                            <input
                              id="contact-name"
                              type="text"
                              required
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder="Alex Rivera"
                              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/50 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-white/30 focus:outline-none"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="contact-email"
                              className="block font-mono text-xs uppercase tracking-wider text-zinc-400"
                            >
                              Email Address
                            </label>
                            <input
                              id="contact-email"
                              type="email"
                              required
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="alex@studio.io"
                              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/50 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-white/30 focus:outline-none"
                            />
                          </div>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 font-mono text-xs text-zinc-400">
                          Summary:{" "}
                          <span className="uppercase text-white">{track}</span>{" "}
                          · <span className="text-white">{engagement}</span>
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <button
                            type="button"
                            onClick={() => setStep(2)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-4 py-2.5 font-mono text-xs text-zinc-400 hover:text-white"
                          >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            Back
                          </button>
                          <button
                            type="submit"
                            className={cn(
                              "inline-flex items-center gap-2 rounded-xl px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider",
                              accentBtn
                            )}
                          >
                            <Send className="h-3.5 w-3.5" />
                            Launch Inquiry
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
