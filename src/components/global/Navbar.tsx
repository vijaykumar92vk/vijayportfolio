"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Command,
  Volume2,
  VolumeX,
  Terminal,
  Clapperboard,
  FileText,
} from "lucide-react";
import { useWorld } from "@/context/WorldContext";
import { SITE_CONFIG } from "@/data/portfolio";
import { Magnetic } from "@/components/ui/Magnetic";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    mode,
    setMode,
    soundEnabled,
    toggleSound,
    setCommandOpen,
    setResumeOpen,
    playSfx,
  } = useWorld();

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The standalone starting gateway page (`/`) renders its own ultra-minimal editorial header
  if (pathname === "/") return null;

  const switchRoute = (target: "dev" | "creator") => {
    setMode(target);
    const dest = target === "dev" ? "/dev" : "/create";
    if (pathname !== dest) {
      router.push(dest);
    }
  };

  const navLinks =
    mode === "dev"
      ? [
          { label: "Projects", href: "#dev-projects" },
          { label: "Skills", href: "#dev-skills" },
          { label: "Exploring", href: "#dev-exploring" },
          { label: "Lab", href: "#dev-lab" },
          { label: "GitHub", href: "#dev-github" },
          { label: "Journey", href: "#timeline" },
        ]
      : [
          { label: "Showreel", href: "#creator-showreel" },
          { label: "Projects", href: "#creator-videos" },
          { label: "Thumbnails", href: "#creator-thumbnails" },
          { label: "Reels", href: "#creator-reels" },
          { label: "Media Club", href: "#creator-leadership" },
          { label: "Journey", href: "#timeline" },
        ];

  const scrollToSection = (href: string) => {
    playSfx("click");
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "flex items-center justify-between rounded-2xl border px-3 py-2 transition-all duration-500 sm:px-4",
            scrolled
              ? "border-white/10 bg-[#070709]/85 shadow-2xl backdrop-blur-xl"
              : "border-transparent bg-transparent"
          )}
        >
          {/* Left: Monogram & Identity */}
          <Link
            href="/"
            onClick={() => playSfx("click")}
            className="group flex items-center gap-2.5"
          >
            <div
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-xl border font-mono text-xs font-bold tracking-tighter transition-all duration-300",
                mode === "dev"
                  ? "border-[#CCFF00]/40 bg-[#CCFF00]/10 text-[#CCFF00] group-hover:shadow-dev-glow"
                  : "border-[#FF2E88]/45 bg-[#FF2E88]/10 text-[#FF2E88] group-hover:shadow-creator-glow"
              )}
            >
              {SITE_CONFIG.monogram}
            </div>
            <div className="hidden flex-col leading-none sm:flex">
              <span className="text-sm font-semibold tracking-tight text-white">
                {SITE_CONFIG.name}
              </span>
              <span className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                {mode === "dev" ? "SYS://BUILDER" : "REC://CREATOR"}
              </span>
            </div>
          </Link>

          {/* Center: Dual World Switcher Pill */}
          <div className="flex items-center gap-3">
            <div
              className="relative flex items-center rounded-full border border-white/10 bg-zinc-950/90 p-1"
              role="tablist"
              aria-label="World Mode Switcher"
            >
              <button
                type="button"
                role="tab"
                data-cursor-zone="code"
                aria-selected={mode === "dev"}
                onClick={() => switchRoute("dev")}
                onMouseEnter={() => playSfx("hover")}
                className={cn(
                  "relative z-10 flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors sm:px-3.5",
                  mode === "dev"
                    ? "text-black"
                    : "text-zinc-400 hover:text-white"
                )}
              >
                {mode === "dev" && (
                  <motion.span
                    layoutId="world-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#CCFF00] shadow-dev-glow"
                  />
                )}
                <Terminal className="h-3.5 w-3.5" />
                <span>BUILD</span>
              </button>

              <button
                type="button"
                role="tab"
                data-cursor-zone="content"
                aria-selected={mode === "creator"}
                onClick={() => switchRoute("creator")}
                onMouseEnter={() => playSfx("hover")}
                className={cn(
                  "relative z-10 flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors sm:px-3.5",
                  mode === "creator"
                    ? "text-white"
                    : "text-zinc-400 hover:text-white"
                )}
              >
                {mode === "creator" && (
                  <motion.span
                    layoutId="world-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#FF2E88] to-[#FF6B35] shadow-creator-glow"
                  />
                )}
                <Clapperboard className="h-3.5 w-3.5" />
                <span>CREATE</span>
              </button>
            </div>

            {/* Section quick links (desktop) */}
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
              {navLinks.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => scrollToSection(item.href)}
                  onMouseEnter={() => playSfx("hover")}
                  className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Right: Sound, Cmd+K, Resume, Contact */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Sound Engine toggle */}
            <button
              type="button"
              onClick={toggleSound}
              title={soundEnabled ? "Mute UI Sound Engine" : "Enable UI Sound Engine"}
              aria-label={soundEnabled ? "Mute UI Sound Engine" : "Enable UI Sound Engine"}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-xl border transition-all",
                soundEnabled
                  ? mode === "dev"
                    ? "border-[#CCFF00]/40 bg-[#CCFF00]/10 text-[#CCFF00]"
                    : "border-[#FF2E88]/40 bg-[#FF2E88]/10 text-[#FF2E88]"
                  : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-white"
              )}
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>

            {/* Command Palette button */}
            <button
              type="button"
              onClick={() => {
                playSfx("paletteOpen");
                setCommandOpen(true);
              }}
              aria-label="Open Command Palette"
              className="flex h-9 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 font-mono text-xs text-zinc-300 transition-all hover:border-white/25 hover:bg-white/[0.07] hover:text-white"
            >
              <Command className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">K</span>
            </button>

            {/* Resume preview */}
            <button
              type="button"
              onClick={() => {
                playSfx("click");
                setResumeOpen(true);
              }}
              title="View Resume"
              aria-label="View Resume"
              className="hidden h-9 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 font-mono text-xs text-zinc-300 transition-all hover:border-white/25 hover:text-white md:flex"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>CV</span>
            </button>

            {/* Primary CTA */}
            <Magnetic strength={0.22}>
              <button
                type="button"
                onClick={() => scrollToSection("#contact")}
                className={cn(
                  "rounded-xl px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-wider transition-all sm:px-4",
                  mode === "dev"
                    ? "bg-[#CCFF00] text-black hover:shadow-dev-glow"
                    : "bg-gradient-to-r from-[#FF2E88] to-[#FF6B35] text-white hover:shadow-creator-glow"
                )}
              >
                Hire Me
              </button>
            </Magnetic>
          </div>
        </div>
      </div>
    </header>
  );
}
