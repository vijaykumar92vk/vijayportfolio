"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRightLeft, Clapperboard, Terminal } from "lucide-react";
import { useWorld } from "@/context/WorldContext";
import { WorldMode } from "@/data/portfolio";
import { PortraitMosaicLanding } from "@/components/hero/PortraitMosaicLanding";
import { DevWorld } from "@/components/dev/DevWorld";
import { CreatorWorld } from "@/components/creator/CreatorWorld";
import { ScrollTimeline } from "@/components/shared/ScrollTimeline";
import { TestimonialsMarquee } from "@/components/shared/TestimonialsMarquee";
import { ContactSection } from "@/components/shared/ContactSection";
import { Footer } from "@/components/shared/Footer";
import { APPLE_EASE } from "@/components/ui/motion";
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
  const reduced = useReducedMotion();
  const { mode, setMode, playSfx } = useWorld();

  useEffect(() => {
    if (initialWorld && initialWorld !== mode) {
      setMode(initialWorld);
    }
    // Only sync on initial route entry
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialWorld]);

  const activeWorld = initialWorld ?? mode;
  const otherWorld = activeWorld === "dev" ? "CREATE" : "BUILD";
  const goingToCreator = activeWorld === "dev";

  return (
    <main className="relative min-h-screen">
      {/* Reference Mosaic Portrait Landing on `/` — both BUILD and CREATE render their own integrated studio heroes */}
      {showSplitHero ? <PortraitMosaicLanding /> : null}

      {/* Active World Showcase Stage */}
      <div id="world-stage" className="relative scroll-mt-20">
        <AnimatePresence mode="wait">
          {activeWorld === "dev" ? (
            <DevWorld key="dev" />
          ) : (
            <CreatorWorld key="creator" />
          )}
        </AnimatePresence>

        {/* Cross-World Bento Portal Switcher Banner */}
        <div
          className={cn(
            "pb-16 pt-6",
            activeWorld === "dev" ? "bg-[#050608]" : "bg-[#070609]"
          )}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.button
              type="button"
              data-cursor-zone={goingToCreator ? "content" : "code"}
              whileHover={reduced ? undefined : { y: -3, scale: 1.005 }}
              whileTap={reduced ? undefined : { scale: 0.992 }}
              transition={{ duration: 0.28, ease: APPLE_EASE }}
              onClick={() => {
                const nextMode = goingToCreator ? "creator" : "dev";
                playSfx(goingToCreator ? "switchCreator" : "switchDev");
                setMode(nextMode);
                router.push(nextMode === "dev" ? "/dev" : "/create");
              }}
              className={cn(
                "group relative flex w-full flex-col items-start justify-between gap-6 overflow-hidden rounded-[28px] border p-6 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050608] sm:flex-row sm:items-center sm:p-9",
                goingToCreator
                  ? "border-white/[0.1] bg-gradient-to-br from-[#1C1116] via-[#0F0B10] to-[#08070B] hover:border-[#FF7A45]/45 focus-visible:ring-[#FF7A45]"
                  : "border-white/[0.1] bg-gradient-to-br from-[#0E1614] via-[#0A0E12] to-[#06070A] hover:border-[#CCFF00]/45 focus-visible:ring-[#CCFF00]"
              )}
            >
              {/* Top specular hairline */}
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent to-transparent",
                  goingToCreator ? "via-[#FF7A45]/50" : "via-[#CCFF00]/50"
                )}
              />

              {/* Ambient glow corner */}
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100",
                  goingToCreator
                    ? "bg-[#FF7A45]/15 opacity-60"
                    : "bg-[#CCFF00]/12 opacity-60"
                )}
              />

              <div className="relative z-10 max-w-2xl">
                <span
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em]",
                    goingToCreator
                      ? "border-[#FF7A45]/35 bg-[#FF7A45]/10 text-[#FF9B6A]"
                      : "border-[#CCFF00]/35 bg-[#CCFF00]/10 text-[#CCFF00]"
                  )}
                >
                  {goingToCreator ? (
                    <Clapperboard className="h-3 w-3" />
                  ) : (
                    <Terminal className="h-3 w-3" />
                  )}
                  EXPLORE THE OTHER SIDE OF THE IDENTITY
                </span>
                <h3 className="mt-3 font-sans text-2xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
                  {goingToCreator ? (
                    <>
                      Step into{" "}
                      <span className="font-editorial font-normal italic text-[#FF9B6A]">
                        Create Studio
                      </span>{" "}
                      — Films, Reels, Strategy &amp; Awards
                    </>
                  ) : (
                    <>
                      Step into{" "}
                      <span className="text-[#CCFF00]">Build OS</span> —
                      Engineering Projects, Code Lab &amp; Live GitHub
                    </>
                  )}
                </h3>
              </div>

              <span
                className={cn(
                  "relative z-10 inline-flex shrink-0 items-center gap-2.5 rounded-full px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-black transition-all duration-300 group-hover:translate-x-1",
                  goingToCreator
                    ? "bg-gradient-to-r from-[#FF9B6A] to-[#FF7A45] shadow-[0_10px_30px_-8px_rgba(255,122,69,0.5)]"
                    : "bg-[#CCFF00] shadow-[0_10px_30px_-8px_rgba(204,255,0,0.45)]"
                )}
              >
                <ArrowRightLeft className="h-4 w-4" />
                Switch to {otherWorld}
              </span>
            </motion.button>
          </div>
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
