"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Play, MoveHorizontal, ArrowUpRight } from "lucide-react";
import { useWorld } from "@/context/WorldContext";

type CursorVariant = "default" | "pointer" | "project" | "video" | "drag";

export function CustomCursor() {
  const { mode } = useWorld();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [label, setLabel] = useState("");
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 900, damping: 45, mass: 0.15 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 45, mass: 0.15 });

  const ringX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.5 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isFinePointer || reduced) return;

    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    const onPointerMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const onPointerOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorEl = target.closest<HTMLElement>("[data-cursor]");
      if (cursorEl) {
        const type = cursorEl.getAttribute("data-cursor") as CursorVariant;
        const text = cursorEl.getAttribute("data-cursor-text") || "";
        if (
          type === "project" ||
          type === "video" ||
          type === "drag" ||
          type === "pointer"
        ) {
          setVariant(type);
          setLabel(text);
          return;
        }
      }

      const interactive = target.closest(
        "a, button, [role='button'], input, textarea, select"
      );
      if (interactive) {
        setVariant("pointer");
        setLabel("");
      } else {
        setVariant("default");
        setLabel("");
      }
    };

    const onMouseDown = () => setPressed(true);
    const onMouseUp = () => setPressed(false);
    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseover", onPointerOver, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseover", onPointerOver);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled) return null;

  const accent = mode === "dev" ? "#CCFF00" : "#FF2E88";
  const isExpanded =
    variant === "project" || variant === "video" || variant === "drag";

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[95] overflow-hidden"
      aria-hidden="true"
    >
      {/* Outer ring / badge */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: isExpanded ? 84 : variant === "pointer" ? 46 : 34,
          height: isExpanded ? 84 : variant === "pointer" ? 46 : 34,
          scale: pressed ? 0.86 : 1,
          backgroundColor: isExpanded
            ? accent
            : variant === "pointer"
            ? `${accent}1A`
            : "transparent",
          borderColor: isExpanded
            ? accent
            : variant === "pointer"
            ? accent
            : "rgba(255,255,255,0.45)",
        }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border backdrop-blur-[2px]"
      >
        {variant === "project" && (
          <span className="flex items-center gap-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-black">
            {label || "VIEW"}
            <ArrowUpRight className="h-3 w-3" />
          </span>
        )}
        {variant === "video" && (
          <span className="flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
            <Play className="h-3.5 w-3.5 fill-current" />
            {label || "PLAY"}
          </span>
        )}
        {variant === "drag" && (
          <span className="flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-black">
            <MoveHorizontal className="h-3.5 w-3.5" />
            {label || "DRAG"}
          </span>
        )}
      </motion.div>

      {/* Inner precision dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible && !isExpanded ? 1 : 0,
          scale: pressed ? 0.6 : variant === "pointer" ? 0.5 : 1,
          backgroundColor: accent,
        }}
        transition={{ duration: 0.14 }}
        className="fixed left-0 top-0 h-2 w-2 rounded-full"
      />
    </div>
  );
}
