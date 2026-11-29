"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Terminal, Film, ArrowDownRight } from "lucide-react";
import { useWorld } from "@/context/WorldContext";
import { SITE_CONFIG } from "@/data/portfolio";
import { MosaicPortraitCanvas } from "@/components/hero/MosaicPortraitCanvas";
import { Magnetic } from "@/components/ui/Magnetic";

export function PortraitMosaicLanding() {
  const { preloaderDone, enterWorld, playSfx } = useWorld();
  const [liveTime, setLiveTime] = useState("--:--");
  const [hoverRealm, setHoverRealm] = useState<"dev" | "creator" | null>(null);
  const [warping, setWarping] = useState(false);

  // Live IST clock for the top editorial metadata strip
  useEffect(() => {
    const update = () => {
      try {
        const str = new Intl.DateTimeFormat("en-IN", {
          timeZone: SITE_CONFIG.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setLiveTime(str);
      } catch {
        setLiveTime("IST");
      }
    };
    update();
    const id = window.setInterval(update, 15000);
    return () => window.clearInterval(id);
  }, []);

  const handleChooseWorld = (target: "dev" | "creator") => {
    setWarping(true);
    playSfx(target === "dev" ? "switchDev" : "switchCreator");
    window.setTimeout(() => {
      enterWorld(target);
      window.setTimeout(() => setWarping(false), 650);
    }, 340);
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#050505] pt-20 text-white"
    >
      {/* Full-bleed 3D Mosaic Portrait Canvas (Reference Video Core) */}
      <MosaicPortraitCanvas
        ready={preloaderDone}
        warpActive={warping}
        hoverRealm={hoverRealm}
      />

      {/* Subtle bottom vignette so terminal copy & giant serif name stay razor-legible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[44%] bg-gradient-to-t from-[#050505] via-[#050505]/72 to-transparent"
      />

      {/* Delicate Handwritten White Signature Stroke sweeping across portrait (matching reference 00:05-00:08) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6"
      >
        <svg
          viewBox="0 0 1100 320"
          className="w-full max-w-5xl -translate-y-4 overflow-visible opacity-75"
          fill="none"
        >
          <motion.path
            d="M 80 250 C 175 190, 235 90, 278 44 C 266 135, 255 210, 252 246 C 315 162, 378 86, 442 64 C 415 130, 396 175, 424 180 C 460 186, 512 106, 548 118 C 566 125, 558 176, 594 176 C 632 176, 668 110, 712 114 C 745 117, 738 178, 774 172 C 818 164, 868 92, 916 86 C 958 80, 962 128, 1020 108"
            stroke="rgba(255, 255, 255, 0.72)"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray="1"
            initial={{ strokeDashoffset: 1, opacity: 0 }}
            animate={
              preloaderDone
                ? { strokeDashoffset: 0, opacity: 1 }
                : { strokeDashoffset: 1, opacity: 0 }
            }
            transition={{
              strokeDashoffset: {
                duration: 2.1,
                delay: 1.35,
                ease: [0.22, 1, 0.36, 1],
              },
              opacity: { duration: 0.4, delay: 1.35 },
            }}
          />
        </svg>
      </div>

      {/* Top Editorial Metadata Strip (matching reference top row) */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={preloaderDone ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="relative z-20 mx-auto hidden w-full max-w-7xl grid-cols-3 gap-6 px-6 pt-3 text-[11px] sm:grid lg:px-8"
      >
        <div className="leading-snug">
          <p className="text-zinc-500">Currently</p>
          <p className="mt-0.5 text-zinc-200">
            Full-Stack Engineer &amp; Motion Creator
          </p>
        </div>

        <div className="text-center leading-snug">
          <p className="text-zinc-500">Based in</p>
          <p className="mt-0.5 font-mono text-zinc-200 tabular-nums">
            {SITE_CONFIG.location} ({liveTime} {SITE_CONFIG.timezoneLabel})
          </p>
        </div>

        <div className="text-right leading-snug">
          <p className="text-zinc-500">Protocol</p>
          <p className="mt-0.5 font-mono text-zinc-200">
            Two Worlds · Build &amp; Create
          </p>
        </div>
      </motion.div>

      {/* Center breathing space so Vijay's 3D mosaic portrait commands the viewport */}
      <div className="pointer-events-none flex-1 min-h-[38svh]" />

      {/* Bottom Editorial Stage: Terminal Sigma Welcome + Build/Create Prompt + Giant Name */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-4 pb-3 sm:px-6 lg:px-10">
        {/* Row above name: Left terminal sigma message, Right Build / Create choice */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={preloaderDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.75, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          {/* Welcoming Sigma Message in Terminal Font Style */}
          <div className="max-w-lg font-mono">
            <div className="mb-2 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-zinc-400">
              <span className="text-white">&gt;</span>
              <span>VIJAY_KUMAR.SYS // WELCOME</span>
              <motion.span
                animate={{ opacity: [1, 1, 0, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="inline-block h-3 w-1.5 bg-white"
              />
            </div>
            <p className="text-xs leading-relaxed text-zinc-300 sm:text-[13px]">
              Built in silence. Executed with ruthless precision.
              <br />
              Welcome to my world — where relentless full-stack engineering
              meets frames crafted to command attention.
            </p>
          </div>

          {/* Direct World Entry Question & Build / Create Buttons */}
          <div className="flex flex-col items-start gap-2.5 md:items-end">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-400">
              &gt; CHOOSE YOUR PATH — BUILD OR CREATE?
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <Magnetic strength={0.18}>
                <button
                  type="button"
                  data-cursor-zone="code"
                  onMouseEnter={() => {
                    setHoverRealm("dev");
                    playSfx("hover");
                  }}
                  onMouseLeave={() => setHoverRealm(null)}
                  onClick={() => handleChooseWorld("dev")}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-black/75 px-5 py-2.5 font-mono text-xs text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
                >
                  <Terminal className="h-3.5 w-3.5" />
                  <span className="font-semibold tracking-wider">BUILD</span>
                  <span className="text-[10px] opacity-60">CODE</span>
                  <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </button>
              </Magnetic>

              <Magnetic strength={0.18}>
                <button
                  type="button"
                  data-cursor-zone="content"
                  onMouseEnter={() => {
                    setHoverRealm("creator");
                    playSfx("hover");
                  }}
                  onMouseLeave={() => setHoverRealm(null)}
                  onClick={() => handleChooseWorld("creator")}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-black/75 px-5 py-2.5 font-mono text-xs text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
                >
                  <Film className="h-3.5 w-3.5" />
                  <span className="font-semibold tracking-wider">CREATE</span>
                  <span className="text-[10px] opacity-60">REELS</span>
                  <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </button>
              </Magnetic>
            </div>
          </div>
        </motion.div>

        {/* Edge-to-Edge Monumental Editorial Italic Name (matching reference video bottom typography) */}
        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={preloaderDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="select-none text-center font-editorial italic font-normal leading-[0.82] tracking-[-0.03em] text-white"
          style={{ fontSize: "clamp(3.6rem, 15.2vw, 13.8rem)" }}
        >
          {SITE_CONFIG.name}
        </motion.h1>
      </div>
    </section>
  );
}
