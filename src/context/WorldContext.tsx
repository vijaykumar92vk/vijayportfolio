"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { MotionConfig } from "framer-motion";
import { WorldMode } from "@/data/portfolio";
import { SoundEffect, soundEngine } from "@/lib/sound";

interface WorldContextValue {
  mode: WorldMode;
  hasEntered: boolean;
  isTransitioning: boolean;
  soundEnabled: boolean;
  commandOpen: boolean;
  resumeOpen: boolean;
  konamiActive: boolean;
  preloaderDone: boolean;
  buildTransitionActive: boolean;
  setMode: (next: WorldMode, options?: { scrollToContent?: boolean }) => void;
  toggleMode: () => void;
  enterWorld: (next: WorldMode) => void;
  toggleSound: () => void;
  playSfx: (effect: SoundEffect) => void;
  setCommandOpen: (open: boolean) => void;
  setResumeOpen: (open: boolean) => void;
  setPreloaderDone: (done: boolean) => void;
  startBuildTransition: () => void;
  completeBuildTransition: () => void;
  triggerKonami: () => void;
  dismissKonami: () => void;
}

const WorldContext = createContext<WorldContextValue | null>(null);

export function WorldProvider({
  children,
  initialMode = "dev",
}: {
  children: React.ReactNode;
  initialMode?: WorldMode;
}) {
  const [mode, setModeState] = useState<WorldMode>(initialMode);
  const [hasEntered, setHasEntered] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [konamiActive, setKonamiActive] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [buildTransitionActive, setBuildTransitionActive] = useState(false);

  // Sync data-world attribute on <html> for instant CSS variable theming
  useEffect(() => {
    document.documentElement.setAttribute("data-world", mode);
  }, [mode]);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => {
          const next = !prev;
          if (next) soundEngine.play("paletteOpen");
          return next;
        });
      }
      if (e.key === "Escape") {
        setCommandOpen(false);
        setResumeOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const setMode = useCallback(
    (next: WorldMode, options?: { scrollToContent?: boolean }) => {
      if (next !== mode) {
        setIsTransitioning(true);
        setModeState(next);
        soundEngine.play(next === "dev" ? "switchDev" : "switchCreator");
        window.setTimeout(() => setIsTransitioning(false), 520);
      } else {
        soundEngine.play("click");
      }

      if (options?.scrollToContent) {
        setHasEntered(true);
        window.setTimeout(() => {
          const el = document.getElementById("world-stage");
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 120);
      }
    },
    [mode]
  );

  const toggleMode = useCallback(() => {
    setMode(mode === "dev" ? "creator" : "dev");
  }, [mode, setMode]);

  const enterWorld = useCallback(
    (next: WorldMode) => {
      setHasEntered(true);
      setMode(next, { scrollToContent: true });
    },
    [setMode]
  );

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      return next;
    });
  }, []);

  const playSfx = useCallback((effect: SoundEffect) => {
    soundEngine.play(effect);
  }, []);

  const triggerKonami = useCallback(() => {
    setKonamiActive(true);
    soundEngine.play("konami");
  }, []);

  const dismissKonami = useCallback(() => {
    setKonamiActive(false);
  }, []);

  const startBuildTransition = useCallback(() => {
    setBuildTransitionActive(true);
  }, []);

  const completeBuildTransition = useCallback(() => {
    setBuildTransitionActive(false);
  }, []);

  const value = useMemo<WorldContextValue>(
    () => ({
      mode,
      hasEntered,
      isTransitioning,
      soundEnabled,
      commandOpen,
      resumeOpen,
      konamiActive,
      preloaderDone,
      buildTransitionActive,
      setMode,
      toggleMode,
      enterWorld,
      toggleSound,
      playSfx,
      setCommandOpen,
      setResumeOpen,
      setPreloaderDone,
      startBuildTransition,
      completeBuildTransition,
      triggerKonami,
      dismissKonami,
    }),
    [
      mode,
      hasEntered,
      isTransitioning,
      soundEnabled,
      commandOpen,
      resumeOpen,
      konamiActive,
      preloaderDone,
      buildTransitionActive,
      setMode,
      toggleMode,
      enterWorld,
      toggleSound,
      playSfx,
      startBuildTransition,
      completeBuildTransition,
      triggerKonami,
      dismissKonami,
    ]
  );

  return (
    <MotionConfig reducedMotion="user">
      <WorldContext.Provider value={value}>{children}</WorldContext.Provider>
    </MotionConfig>
  );
}

export function useWorld() {
  const ctx = useContext(WorldContext);
  if (!ctx) {
    throw new Error("useWorld must be used within a WorldProvider");
  }
  return ctx;
}
