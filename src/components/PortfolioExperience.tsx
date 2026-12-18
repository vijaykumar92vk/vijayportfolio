"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRightLeft } from "lucide-react";
import { useWorld } from "@/context/WorldContext";
import { WorldMode } from "@/data/portfolio";
import { PortraitMosaicLanding } from "@/components/hero/PortraitMosaicLanding";
import { DevWorld } from "@/components/dev/DevWorld";
import { CreatorWorld } from "@/components/creator/CreatorWorld";
import { ScrollTimeline } from "@/components/shared/ScrollTimeline";
import { TestimonialsMarquee } from "@/components/shared/TestimonialsMarquee";
import { ContactSection } from "@/components/shared/ContactSection";
import { Footer } from "@/components/shared/Footer";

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

        {/* Cross-World Portal Switcher Banner */}
        <div className="bg-[#060608] pb-16 pt-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
              className="group flex w-full flex-col items-start justify-between gap-4 rounded-3xl border border-white/[0.09] bg-gradient-to-br from-[#0B1218] via-[#090B0F] to-[#08090C] p-6 text-left transition-all hover:border-[#38BDF8]/45 sm:flex-row sm:items-center sm:p-8"
            >
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#38BDF8]">
                  EXPLORE THE OTHER SIDE OF THE IDENTITY
                </span>
                <h3 className="mt-2 font-sans text-2xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
                  {activeWorld === "dev"
                    ? "Flip into Create World — YouTube, Reels, Strategy & Awards"
                    : "Flip into Build World — Projects, Code Lab & Live GitHub"}
                </h3>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-black transition-transform group-hover:translate-x-1">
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
