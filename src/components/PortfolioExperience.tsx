"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRightLeft, Terminal, Clapperboard } from "lucide-react";
import { useWorld } from "@/context/WorldContext";
import { WorldMode } from "@/data/portfolio";
import { PortraitMosaicLanding } from "@/components/hero/PortraitMosaicLanding";
import { DevWorld } from "@/components/dev/DevWorld";
import { DevRobotStage } from "@/components/dev/DevRobotStage";
import { CreatorWorld } from "@/components/creator/CreatorWorld";
import { ScrollTimeline } from "@/components/shared/ScrollTimeline";
import { TestimonialsMarquee } from "@/components/shared/TestimonialsMarquee";
import { ContactSection } from "@/components/shared/ContactSection";
import { Footer } from "@/components/shared/Footer";
import { cn } from "@/lib/utils";

interface PortfolioExperienceProps {
  initialWorld?: WorldMode;
  showSplitHero?: boolean;
}

export function PortfolioExperience({
  initialWorld,
  showSplitHero = true,
}: PortfolioExperienceProps) {
  const router = useRouter();
  const { mode, setMode } = useWorld();

  useEffect(() => {
    if (initialWorld && initialWorld !== mode) {
      setMode(initialWorld);
    }
    // Only sync on initial route entry
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialWorld]);

  const activeWorld = initialWorld ?? mode;
  const otherWorld = activeWorld === "dev" ? "CREATE" : "BUILD";

  return (
    <main className="relative min-h-screen">
      {/* Reference Mosaic Portrait Landing on `/` or Direct World Header on `/dev` and `/create` */}
      {showSplitHero ? (
        <PortraitMosaicLanding />
      ) : (
        <section
          data-cursor-zone={activeWorld === "dev" ? "code" : "content"}
          className="relative overflow-hidden border-b border-white/10 pb-12 pt-28 sm:pt-32"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {activeWorld === "dev" ? (
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <div className="mb-5">
                    <Link
                      href="/"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] text-zinc-400 transition-colors hover:border-white/35 hover:text-white"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Back to Gateway
                    </Link>
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#CCFF00]/40 bg-[#CCFF00]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#CCFF00]">
                    <Terminal className="h-3.5 w-3.5" />
                    BUILD // B.TECH CSE (AI &amp; ML) · NIAT × YENEPOYA
                  </span>
                  <h1 className="mt-4 font-display text-6xl leading-[0.9] tracking-wider text-white sm:text-8xl">
                    ENGINEERED FOR THE WEB.
                  </h1>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base">
                    2nd-year Computer Science Engineering (AI &amp; ML) student
                    building practical full-stack web apps, strengthening C++
                    &amp; DSA, and exploring Remotion programmatic video &amp;
                    AI editing automation.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {[
                      { label: "Projects", href: "#dev-projects" },
                      { label: "Skills Stack", href: "#dev-skills" },
                      { label: "Exploring & Goals", href: "#dev-exploring" },
                      { label: "Interactive Lab", href: "#dev-lab" },
                      { label: "Live GitHub", href: "#dev-github" },
                    ].map((pill) => (
                      <a
                        key={pill.href}
                        href={pill.href}
                        className="rounded-xl border border-white/15 bg-white/[0.03] px-3.5 py-2 font-mono text-xs text-zinc-300 transition-colors hover:border-[#CCFF00]/60 hover:text-[#CCFF00]"
                      >
                        {pill.label}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Live 3D Build Robot Standing on Studio Table */}
                <div className="lg:col-span-6">
                  <DevRobotStage />
                </div>
              </div>
            ) : (
              <div>
                <div className="mb-5">
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] text-zinc-400 transition-colors hover:border-white/35 hover:text-white"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back to Gateway
                  </Link>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#FF2E88]/40 bg-[#FF2E88]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF2E88]">
                  <Clapperboard className="h-3.5 w-3.5" />
                  CREATE // CONTENT CREATOR · VP, NIAT MEDIA CLUB
                </span>
                <h1 className="mt-4 font-display text-6xl tracking-wider text-white sm:text-8xl">
                  STORIES IN MOTION.
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                  Visual storyteller, travel filmmaker, video editor &amp; GRIT
                  Award 2026 recipient crafting travel films, college life
                  series, campus event productions, thumbnails, and motion
                  experiments.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    { label: "Showreel", href: "#creator-showreel" },
                    { label: "Creative Projects", href: "#creator-videos" },
                    { label: "Thumbnails", href: "#creator-thumbnails" },
                    { label: "Reels Deck", href: "#creator-reels" },
                    { label: "Media Club & Awards", href: "#creator-leadership" },
                  ].map((pill) => (
                    <a
                      key={pill.href}
                      href={pill.href}
                      className="rounded-xl border border-white/15 bg-white/[0.03] px-3.5 py-2 font-mono text-xs text-zinc-300 transition-colors hover:border-[#FF2E88]/60 hover:text-[#FF2E88]"
                    >
                      {pill.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Active World Showcase Stage */}
      <div id="world-stage" className="relative scroll-mt-20">
        <AnimatePresence mode="wait">
          {activeWorld === "dev" ? (
            <DevWorld key="dev" />
          ) : (
            <CreatorWorld key="creator" />
          )}
        </AnimatePresence>

        {/* Cross-World Portal Switcher Banner */}
        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <motion.button
            type="button"
            data-cursor-zone={activeWorld === "dev" ? "content" : "code"}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => {
              const nextMode = activeWorld === "dev" ? "creator" : "dev";
              setMode(nextMode);
              router.push(nextMode === "dev" ? "/dev" : "/create");
            }}
            className={cn(
              "group flex w-full flex-col items-start justify-between gap-4 rounded-3xl border p-6 text-left transition-all sm:flex-row sm:items-center sm:p-8",
              activeWorld === "dev"
                ? "border-[#FF2E88]/35 bg-gradient-to-r from-[#140B12] via-[#1C0D18] to-[#1A100A] hover:border-[#FF2E88]/70"
                : "border-[#CCFF00]/35 bg-gradient-to-r from-[#090F0B] via-[#0B1416] to-[#0B0D0E] hover:border-[#CCFF00]/70"
            )}
          >
            <div>
              <span
                className={cn(
                  "font-mono text-[11px] uppercase tracking-[0.25em]",
                  activeWorld === "dev" ? "text-[#FF2E88]" : "text-[#CCFF00]"
                )}
              >
                EXPLORE THE OTHER SIDE OF THE IDENTITY
              </span>
              <h3 className="mt-2 font-display text-3xl tracking-wider text-white sm:text-5xl">
                {activeWorld === "dev"
                  ? "FLIP INTO CREATE WORLD — SHOWREELS, THUMBNAILS & REELS"
                  : "FLIP INTO BUILD WORLD — PROJECTS, CODE LAB & LIVE GITHUB"}
              </h3>
            </div>
            <span
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-2xl px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider transition-transform group-hover:translate-x-1",
                activeWorld === "dev"
                  ? "bg-gradient-to-r from-[#FF2E88] to-[#FF6B35] text-white shadow-creator-glow"
                  : "bg-[#CCFF00] text-black shadow-dev-glow"
              )}
            >
              <ArrowRightLeft className="h-4 w-4" />
              Switch to {otherWorld}
            </span>
          </motion.button>
        </div>
      </div>

      {/* Shared Sections */}
      <ScrollTimeline />
      <TestimonialsMarquee />
      <ContactSection />
      <Footer />
    </main>
  );
}
