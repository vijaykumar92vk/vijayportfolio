"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type CursorZone = "default" | "code" | "content";

function CmdSymbol() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px] text-white"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 7.5L10.5 12L5 16.5" />
      <motion.path
        d="M12.5 16.5H19"
        animate={{ opacity: [1, 1, 0.18, 0.18, 1] }}
        transition={{ duration: 1.15, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

function ReelSymbol() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[19px] w-[19px] text-white"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "11px 11px" }}
      >
        <circle cx="11" cy="11" r="7.5" />
        <circle cx="11" cy="11" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="11" cy="6.7" r="1.15" fill="currentColor" stroke="none" />
        <circle cx="11" cy="15.3" r="1.15" fill="currentColor" stroke="none" />
        <circle cx="6.7" cy="11" r="1.15" fill="currentColor" stroke="none" />
        <circle cx="15.3" cy="11" r="1.15" fill="currentColor" stroke="none" />
      </motion.g>
      <path d="M11 18.5H20" />
    </svg>
  );
}

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [zone, setZone] = useState<CursorZone>("default");
  const [interactive, setInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [isTextField, setIsTextField] = useState(false);

  const cursorRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({
    targetX: -100,
    targetY: -100,
    currX: -100,
    currY: -100,
    initialized: false,
    visible: false,
    zone: "default" as CursorZone,
    interactive: false,
    isTextField: false,
  });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isFinePointer || reduced) return;

    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    const syncFromTarget = (el: HTMLElement | null) => {
      if (!el) return;

      const textInput = Boolean(
        el.closest("input[type='text'], input[type='email'], input:not([type='range']), textarea")
      );
      if (textInput !== stateRef.current.isTextField) {
        stateRef.current.isTextField = textInput;
        setIsTextField(textInput);
      }

      const zoneEl = el.closest<HTMLElement>("[data-cursor-zone]");
      const attr = zoneEl?.getAttribute("data-cursor-zone");
      const nextZone: CursorZone =
        attr === "code" || attr === "content" ? attr : "default";

      if (nextZone !== stateRef.current.zone) {
        stateRef.current.zone = nextZone;
        setZone(nextZone);
      }

      const isInteractive = Boolean(
        el.closest("a, button, [role='button'], [role='slider'], [role='tab']")
      );
      if (isInteractive !== stateRef.current.interactive) {
        stateRef.current.interactive = isInteractive;
        setInteractive(isInteractive);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const s = stateRef.current;
      s.targetX = e.clientX;
      s.targetY = e.clientY;

      if (!s.initialized) {
        s.currX = e.clientX;
        s.currY = e.clientY;
        s.initialized = true;
      }

      if (!s.visible) {
        s.visible = true;
        setVisible(true);
      }

      syncFromTarget(e.target as HTMLElement | null);
    };

    const onScroll = () => {
      const s = stateRef.current;
      if (!s.visible || !s.initialized) return;
      const el = document.elementFromPoint(s.targetX, s.targetY) as HTMLElement | null;
      syncFromTarget(el);
    };

    const onMouseDown = () => setPressed(true);
    const onMouseUp = () => setPressed(false);
    const onMouseLeave = () => {
      stateRef.current.visible = false;
      setVisible(false);
    };
    const onMouseEnter = () => {
      if (stateRef.current.initialized) {
        stateRef.current.visible = true;
        setVisible(true);
      }
    };

    // Frame-rate-independent smooth glide loop (60Hz / 120Hz / 240Hz)
    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const s = stateRef.current;
      const ease = 1 - Math.exp(-20 * dt);
      s.currX += (s.targetX - s.currX) * ease;
      s.currY += (s.targetY - s.currY) * ease;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${s.currX}px, ${s.currY}px, 0)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, []);

  if (!enabled) return null;

  const isSymbol = zone === "code" || zone === "content";
  const showCursor = visible && !isTextField;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[95] overflow-hidden"
      aria-hidden="true"
    >
      <div
        ref={cursorRef}
        className="fixed left-0 top-0 will-change-transform"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      >
        <motion.div
          animate={{
            opacity: showCursor ? 1 : 0,
            scale: pressed ? 0.86 : interactive ? 1.12 : 1,
          }}
          transition={{ type: "spring", stiffness: 420, damping: 30, mass: 0.35 }}
          className="-translate-x-1/2 -translate-y-1/2"
        >
          <motion.div
            animate={{
              width: isSymbol ? 38 : interactive ? 26 : 16,
              height: isSymbol ? 38 : interactive ? 26 : 16,
            }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className={
              isSymbol
                ? "flex items-center justify-center rounded-full border border-white/25 bg-zinc-950/85 backdrop-blur-md"
                : "flex items-center justify-center rounded-full border border-white/55 bg-white/10 backdrop-blur-[2px]"
            }
          >
            <AnimatePresence mode="wait" initial={false}>
              {zone === "code" && (
                <motion.span
                  key="cmd"
                  initial={{ opacity: 0, scale: 0.65, rotate: -10 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.65, rotate: 10 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-center"
                >
                  <CmdSymbol />
                </motion.span>
              )}

              {zone === "content" && (
                <motion.span
                  key="reel"
                  initial={{ opacity: 0, scale: 0.65, rotate: -18 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.65, rotate: 18 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-center"
                >
                  <ReelSymbol />
                </motion.span>
              )}

              {zone === "default" && (
                <motion.span
                  key="dot"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: interactive ? 0.6 : 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.14 }}
                  className="h-1.5 w-1.5 rounded-full bg-white"
                />
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
