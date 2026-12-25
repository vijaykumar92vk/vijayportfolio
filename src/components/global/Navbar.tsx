"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import {
  Command,
  FileText,
  ArrowUpRight,
  Menu,
  X,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useWorld } from "@/context/WorldContext";
import { SITE_CONFIG } from "@/data/portfolio";
import { MovingBorderButton } from "@/components/ui/aceternity";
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

  const { scrollY } = useScroll();
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDevRoute = pathname === "/dev" || (pathname !== "/create" && mode === "dev");

  const navLinks = isDevRoute
    ? [
        { label: "About", href: "#dev-about" },
        { label: "Skills", href: "#dev-skills" },
        { label: "Projects", href: "#dev-projects" },
        { label: "Lab", href: "#dev-lab" },
        { label: "GitHub", href: "#dev-github" },
      ]
    : [
        { label: "About", href: "#creator-about" },
        { label: "Craft", href: "#creator-skills" },
        { label: "YouTube", href: "#creator-videos" },
        { label: "Reels", href: "#creator-reels" },
        { label: "Awards", href: "#creator-leadership" },
      ];

  // Aceternity smart floating navbar: shrinks slightly & subtly hides on fast downward scroll, reappears on scroll up
  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setCompact(latest > 48);
    if (latest > 260 && latest > prev + 8 && !mobileOpen) {
      setHidden(true);
    } else if (latest < prev - 4 || latest <= 120) {
      setHidden(false);
    }
  });

  // Scroll-spy for active section indicator pill
  useEffect(() => {
    if (pathname === "/") return;
    const ids = navLinks.map((n) => n.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-28% 0px -55% 0px", threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, isDevRoute]);

  // Close mobile menu with Escape key
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  // Standalone starting gateway (`/`) renders its own minimal editorial header
  if (pathname === "/") return null;

  const worldAccent = isDevRoute ? "#CCFF00" : "#FF7A45";
  const worldDotClass = isDevRoute ? "bg-[#CCFF00]" : "bg-[#FF7A45]";

  const switchRoute = (target: "dev" | "creator") => {
    playSfx(target === "dev" ? "switchDev" : "switchCreator");
    setMode(target);
    setMobileOpen(false);
    const dest = target === "dev" ? "/dev" : "/create";
    if (pathname !== dest) {
      router.push(dest);
    }
  };

  const scrollToSection = (href: string) => {
    playSfx("click");
    setMobileOpen(false);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -28, opacity: 0 }}
        animate={{
          y: hidden ? -92 : 0,
          opacity: hidden ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 320, damping: 32 }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-5"
      >
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 360, damping: 34 }}
          className={cn(
            "pointer-events-auto relative flex items-center justify-between gap-2 rounded-full border border-white/[0.11] bg-[#090A0D]/80 px-2.5 py-2 shadow-[0_14px_50px_rgba(0,0,0,0.72)] backdrop-blur-2xl transition-all duration-300 sm:gap-3 sm:px-3",
            compact ? "w-full max-w-4xl" : "w-full max-w-5xl"
          )}
        >
          {/* Subtle top specular edge highlight (Aceternity glass hairline) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
          />

          {/* Left: Clean Monogram Back-to-Gateway + Compact World Switcher */}
          <div className="flex items-center gap-2">
            <Link
              href="/"
              onClick={() => playSfx("click")}
              title="Return to Gateway"
              className="group flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] font-mono text-xs font-bold text-white transition-all duration-300 hover:border-white/40 hover:bg-white hover:text-black"
            >
              {SITE_CONFIG.monogram}
            </Link>

            <div
              className="relative flex items-center rounded-full border border-white/[0.08] bg-black/60 p-0.5"
              role="tablist"
              aria-label="Switch portfolio realm"
            >
              <button
                type="button"
                role="tab"
                data-cursor-zone="code"
                aria-selected={isDevRoute}
                onClick={() => switchRoute("dev")}
                className={cn(
                  "relative z-10 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors",
                  isDevRoute ? "text-black" : "text-zinc-400 hover:text-white"
                )}
              >
                    {isDevRoute && (
                      <motion.span
                        layoutId="nav-world-indicator"
                        transition={{ type: "spring", stiffness: 450, damping: 34 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#CCFF00]"
                      />
                    )}
                    Build
                  </button>
                  <button
                    type="button"
                    role="tab"
                    data-cursor-zone="content"
                    aria-selected={!isDevRoute}
                    onClick={() => switchRoute("creator")}
                    className={cn(
                      "relative z-10 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors",
                      !isDevRoute ? "text-black" : "text-zinc-400 hover:text-white"
                    )}
                  >
                    {!isDevRoute && (
                      <motion.span
                        layoutId="nav-world-indicator"
                        transition={{ type: "spring", stiffness: 450, damping: 34 }}
                        className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#FF9B6A] to-[#FF7A45]"
                      />
                    )}
                Create
              </button>
            </div>
          </div>

          {/* Center: Aceternity Sliding Magnetic Hover Pill Navigation */}
          <nav
            aria-label="Section navigation"
            onMouseLeave={() => setHoveredNav(null)}
            className="hidden items-center gap-0.5 md:flex"
          >
            {navLinks.map((item) => {
              const isActive = activeSection === item.href;
              const isHovered = hoveredNav === item.href;

              return (
                <button
                  key={item.href}
                  type="button"
                  onMouseEnter={() => {
                    setHoveredNav(item.href);
                    playSfx("hover");
                  }}
                  onClick={() => scrollToSection(item.href)}
                  className={cn(
                    "relative rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors duration-200 lg:px-3.5",
                    isActive || isHovered
                      ? "text-white"
                      : "text-zinc-400 hover:text-white"
                  )}
                >
                  {isHovered && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-white/[0.09]"
                    />
                  )}
                  <span className="flex items-center gap-1.5">
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-dot"
                        className={cn("h-1.5 w-1.5 rounded-full", worldDotClass)}
                      />
                    )}
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right: Quiet Utilities + Aceternity Moving-Border Contact CTA */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundEnabled ? "Mute audio" : "Enable audio"}
              className="hidden h-8 w-8 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/[0.07] hover:text-white sm:flex"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-white" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                playSfx("click");
                setResumeOpen(true);
              }}
              aria-label="Open Resume"
              title="View Resume"
              className="hidden h-8 items-center gap-1 rounded-full px-2.5 font-mono text-[11px] text-zinc-400 transition-colors hover:bg-white/[0.07] hover:text-white lg:flex"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>CV</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playSfx("paletteOpen");
                setCommandOpen(true);
              }}
              aria-label="Command Palette"
              title="Command Palette (Ctrl+K)"
              className="hidden h-8 items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2.5 font-mono text-[10px] text-zinc-400 transition-colors hover:border-white/25 hover:text-white sm:flex"
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>

            <MovingBorderButton
              onClick={() => scrollToSection("#contact")}
              beamColor={worldAccent}
              innerClassName="px-4 py-1.5 text-[11px]"
            >
              <span>Contact</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MovingBorderButton>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-200 md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </motion.div>
      </motion.header>

      {/* Mobile Floating Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-20 z-40 rounded-3xl border border-white/12 bg-[#0A0B0E]/95 p-4 shadow-2xl backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => scrollToSection(item.href)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-medium text-zinc-200 hover:bg-white/[0.06] hover:text-white"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                </button>
              ))}
              <div className="mt-2 flex items-center gap-2 border-t border-white/10 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setResumeOpen(true);
                  }}
                  className="flex-1 rounded-xl border border-white/10 bg-white/[0.04] py-2.5 font-mono text-xs text-zinc-200"
                >
                  View CV
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setCommandOpen(true);
                  }}
                  className="flex-1 rounded-xl border border-white/10 bg-white/[0.04] py-2.5 font-mono text-xs text-zinc-200"
                >
                  Search (⌘K)
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
