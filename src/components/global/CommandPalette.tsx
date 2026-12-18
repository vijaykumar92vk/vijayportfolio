"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  Terminal,
  Clapperboard,
  Code2,
  Film,
  Copy,
  FileText,
  Sparkles,
  Volume2,
  ArrowRight,
  Compass,
  Check,
} from "lucide-react";
import { useWorld } from "@/context/WorldContext";
import {
  DEV_PROJECTS,
  SITE_CONFIG,
  VERTICAL_REELS,
  YOUTUBE_VIDEOS,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  action: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname();
  const {
    mode,
    setMode,
    commandOpen,
    setCommandOpen,
    setResumeOpen,
    soundEnabled,
    toggleSound,
    triggerKonami,
    playSfx,
  } = useWorld();

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const jumpTo = (sectionId: string, targetMode?: "dev" | "creator") => {
    setCommandOpen(false);
    const desiredPath =
      targetMode === "dev"
        ? "/dev"
        : targetMode === "creator"
        ? "/create"
        : pathname === "/"
        ? mode === "dev"
          ? "/dev"
          : "/create"
        : pathname;

    if (targetMode && targetMode !== mode) {
      setMode(targetMode);
    }

    if (pathname !== desiredPath) {
      router.push(`${desiredPath}#${sectionId}`);
    } else {
      window.setTimeout(() => {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  };

  const commands = useMemo<CommandItem[]>(() => {
    const base: CommandItem[] = [
      {
        id: "switch-dev",
        group: "Switch Worlds",
        label: "Enter BUILD World (Coding Portfolio)",
        hint: "/dev",
        icon: <Terminal className="h-4 w-4 text-[#CCFF00]" />,
        action: () => {
          setCommandOpen(false);
          setMode("dev");
          router.push("/dev");
        },
      },
      {
        id: "switch-creator",
        group: "Switch Worlds",
        label: "Enter CREATE World (Content & Motion Portfolio)",
        hint: "/create",
        icon: <Clapperboard className="h-4 w-4 text-[#38BDF8]" />,
        action: () => {
          setCommandOpen(false);
          setMode("creator");
          router.push("/create");
        },
      },
      {
        id: "nav-hero",
        group: "Jump To Section",
        label: "Starting Portrait Gateway",
        hint: "/",
        icon: <Compass className="h-4 w-4 text-zinc-400" />,
        action: () => {
          setCommandOpen(false);
          router.push("/");
        },
      },
      {
        id: "nav-dev-projects",
        group: "Jump To Section",
        label: "Developer Bento Projects",
        hint: "BUILD",
        icon: <Code2 className="h-4 w-4 text-[#CCFF00]" />,
        action: () => jumpTo("dev-projects", "dev"),
      },
      {
        id: "nav-dev-lab",
        group: "Jump To Section",
        label: "Interactive Lab & Terminal Playground",
        hint: "BUILD",
        icon: <Code2 className="h-4 w-4 text-[#00E5FF]" />,
        action: () => jumpTo("dev-lab", "dev"),
      },
      {
        id: "nav-dev-github",
        group: "Jump To Section",
        label: "Live GitHub Activity & Skills Orbit",
        hint: "BUILD",
        icon: <Code2 className="h-4 w-4 text-[#CCFF00]" />,
        action: () => jumpTo("dev-github", "dev"),
      },
      {
        id: "nav-creator-showreel",
        group: "Jump To Section",
        label: "Create About & Social Media Strategy",
        hint: "CREATE",
        icon: <Film className="h-4 w-4 text-[#38BDF8]" />,
        action: () => jumpTo("creator-about", "creator"),
      },
      {
        id: "nav-creator-videos",
        group: "Jump To Section",
        label: "Featured YouTube Videos",
        hint: "CREATE",
        icon: <Film className="h-4 w-4 text-[#38BDF8]" />,
        action: () => jumpTo("creator-videos", "creator"),
      },
      {
        id: "nav-creator-thumbs",
        group: "Jump To Section",
        label: "Before / After Thumbnail Slider",
        hint: "CREATE",
        icon: <Film className="h-4 w-4 text-[#38BDF8]" />,
        action: () => jumpTo("creator-thumbnails", "creator"),
      },
      {
        id: "nav-creator-reels",
        group: "Jump To Section",
        label: "Instagram Reels & Watch Links",
        hint: "CREATE",
        icon: <Film className="h-4 w-4 text-[#38BDF8]" />,
        action: () => jumpTo("creator-reels", "creator"),
      },
      {
        id: "nav-creator-moments",
        group: "Jump To Section",
        label: "Creator Moments & Campus Photos (3:4)",
        hint: "CREATE",
        icon: <Sparkles className="h-4 w-4 text-[#38BDF8]" />,
        action: () => jumpTo("creator-moments", "creator"),
      },
      {
        id: "nav-creator-workflow",
        group: "Jump To Section",
        label: "AI Video Making & Editing Workflow",
        hint: "CREATE",
        icon: <Sparkles className="h-4 w-4 text-[#38BDF8]" />,
        action: () => jumpTo("creator-workflow", "creator"),
      },
      {
        id: "nav-creator-awards",
        group: "Jump To Section",
        label: "NIAT Media Club & Awards",
        hint: "CREATE",
        icon: <Sparkles className="h-4 w-4 text-[#38BDF8]" />,
        action: () => jumpTo("creator-leadership", "creator"),
      },
      {
        id: "nav-timeline",
        group: "Jump To Section",
        label: "About Me — Scroll Journey Timeline",
        hint: "SHARED",
        icon: <Compass className="h-4 w-4 text-zinc-300" />,
        action: () => jumpTo("timeline"),
      },
      {
        id: "nav-contact",
        group: "Jump To Section",
        label: "Start a Project / Contact Vijay",
        hint: "CTA",
        icon: <ArrowRight className="h-4 w-4 text-zinc-300" />,
        action: () => jumpTo("contact"),
      },
      {
        id: "action-resume",
        group: "Quick Actions",
        label: "Open & Download Resume (CV)",
        hint: "PDF / Print",
        icon: <FileText className="h-4 w-4 text-zinc-300" />,
        action: () => {
          setCommandOpen(false);
          setResumeOpen(true);
        },
      },
      {
        id: "action-copy-email",
        group: "Quick Actions",
        label: `Copy Email (${SITE_CONFIG.email})`,
        hint: copied ? "Copied!" : "Clipboard",
        icon: copied ? (
          <Check className="h-4 w-4 text-[#CCFF00]" />
        ) : (
          <Copy className="h-4 w-4 text-zinc-300" />
        ),
        action: () => {
          navigator.clipboard?.writeText(SITE_CONFIG.email).catch(() => {});
          playSfx("copy");
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: "action-sound",
        group: "Quick Actions",
        label: soundEnabled ? "Mute UI Sound Engine" : "Enable UI Sound Engine",
        hint: soundEnabled ? "ON" : "OFF",
        icon: <Volume2 className="h-4 w-4 text-zinc-300" />,
        action: () => toggleSound(),
      },
      {
        id: "action-konami",
        group: "Quick Actions",
        label: "Trigger Konami Overdrive Easter Egg",
        hint: "↑↑↓↓←→←→BA",
        icon: <Sparkles className="h-4 w-4 text-[#FF2E88]" />,
        action: () => {
          setCommandOpen(false);
          triggerKonami();
        },
      },
    ];

    const projectItems: CommandItem[] = DEV_PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: "Projects (BUILD)",
      label: p.title,
      hint: p.category,
      icon: <Code2 className="h-4 w-4 text-[#00E5FF]" />,
      action: () => jumpTo("dev-projects", "dev"),
    }));

    const videoItems: CommandItem[] = YOUTUBE_VIDEOS.map((v) => ({
      id: `vid-${v.id}`,
      group: "YouTube Videos (CREATE)",
      label: v.title,
      hint: v.category,
      icon: <Film className="h-4 w-4 text-[#38BDF8]" />,
      action: () => jumpTo("creator-videos", "creator"),
    }));

    const reelItems: CommandItem[] = VERTICAL_REELS.map((r) => ({
      id: `reel-${r.id}`,
      group: "Instagram Reels (CREATE)",
      label: r.title,
      hint: r.platform,
      icon: <Film className="h-4 w-4 text-[#38BDF8]" />,
      action: () => jumpTo("creator-reels", "creator"),
    }));

    return [...base, ...projectItems, ...videoItems, ...reelItems];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, soundEnabled, copied]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [commands, query]);

  useEffect(() => {
    if (commandOpen) {
      setQuery("");
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [commandOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % Math.max(1, filtered.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex(
        (prev) =>
          (prev - 1 + Math.max(1, filtered.length)) %
          Math.max(1, filtered.length)
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      playSfx("click");
      filtered[activeIndex].action();
    }
  };

  // Group filtered items for clean headings
  const grouped = useMemo(() => {
    const map = new Map<string, { item: CommandItem; flatIndex: number }[]>();
    filtered.forEach((item, idx) => {
      const list = map.get(item.group) || [];
      list.push({ item, flatIndex: idx });
      map.set(item.group, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <AnimatePresence>
      {commandOpen && (
        <motion.div
          key="command-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setCommandOpen(false)}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/75 px-4 pt-[12vh] backdrop-blur-md"
        >
          <motion.div
            key="command-modal"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#0C0C0F]/95 shadow-[0_30px_100px_rgba(0,0,0,0.85)]"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-zinc-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, search projects, or switch worlds..."
                className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
              />
              <kbd className="rounded-md border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[56vh] overflow-y-auto p-2">
              {grouped.length === 0 ? (
                <div className="py-12 text-center font-mono text-xs text-zinc-500">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                grouped.map(([group, entries]) => (
                  <div key={group} className="mb-3 last:mb-0">
                    <div className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      {group}
                    </div>
                    <div className="space-y-0.5">
                      {entries.map(({ item, flatIndex }) => {
                        const isActive = flatIndex === activeIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(flatIndex)}
                            onClick={() => {
                              playSfx("click");
                              item.action();
                            }}
                            className={cn(
                              "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                              isActive
                                ? mode === "dev"
                                  ? "bg-[#CCFF00]/15 text-white"
                                  : "bg-[#38BDF8]/18 text-white"
                                : "text-zinc-300 hover:bg-white/5"
                            )}
                          >
                            <span className="flex items-center gap-3 truncate">
                              {item.icon}
                              <span className="truncate">{item.label}</span>
                            </span>
                            {item.hint && (
                              <span className="ml-3 shrink-0 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                                {item.hint}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer hints */}
            <div className="flex items-center justify-between border-t border-white/10 bg-black/40 px-4 py-2.5 font-mono text-[10px] text-zinc-500">
              <div className="flex items-center gap-4">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
                <span>ESC Close</span>
              </div>
              <span
                className={
                  mode === "dev" ? "text-[#CCFF00]" : "text-[#FF2E88]"
                }
              >
                ACTIVE: {mode === "dev" ? "BUILD" : "CREATE"}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
