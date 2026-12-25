"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  type HTMLMotionProps,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

export type BentoTheme = "dev" | "creator" | "neutral";

interface BentoSurfaceProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: React.ReactNode;
  theme?: BentoTheme;
  spotlightColor?: string;
  interactive?: boolean;
  specular?: boolean;
  hoverLift?: boolean;
}

/**
 * Refined Apple-grade Bento card surface with pointer-tracking specular sheen,
 * inner top hairline highlight, tactile hover lift, and full reduced-motion safety.
 */
export function BentoSurface({
  children,
  className,
  theme = "dev",
  spotlightColor,
  interactive = false,
  specular = true,
  hoverLift = true,
  onMouseMove,
  onMouseLeave,
  ...rest
}: BentoSurfaceProps) {
  const reduced = useReducedMotion();
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const resolvedSpotlight =
    spotlightColor ??
    (theme === "creator"
      ? "rgba(255, 122, 69, 0.14)"
      : theme === "dev"
      ? "rgba(204, 255, 0, 0.10)"
      : "rgba(255, 255, 255, 0.08)");

  const bg = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${resolvedSpotlight}, transparent 72%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!reduced) {
      const rect = e.currentTarget.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    }
    onMouseMove?.(e);
  };

  const handleLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    mouseX.set(-400);
    mouseY.set(-400);
    onMouseLeave?.(e);
  };

  const themeClass =
    theme === "creator"
      ? "bento-surface-creator border-white/[0.09] hover:border-[#FF7A45]/30"
      : theme === "dev"
      ? "bento-surface-dev border-white/[0.085] hover:border-[#CCFF00]/28"
      : "bg-[#0B0C10]/90 border-white/[0.085] hover:border-white/20";

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileHover={
        hoverLift && !reduced
          ? { y: -3, transition: { duration: 0.28, ease: APPLE_EASE } }
          : undefined
      }
      className={cn(
        "group relative overflow-hidden rounded-[28px] border transition-colors duration-300",
        themeClass,
        interactive &&
          "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050608]",
        interactive &&
          (theme === "creator"
            ? "focus-visible:ring-[#FF7A45]"
            : "focus-visible:ring-[#CCFF00]"),
        className
      )}
      {...rest}
    >
      {/* Subtle Apple-like top hairline light catch */}
      {specular && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-8 top-0 z-20 h-px bg-gradient-to-r from-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100",
            theme === "creator"
              ? "via-[#FFD7C2]/35"
              : theme === "dev"
              ? "via-white/30"
              : "via-white/25"
          )}
        />
      )}

      {/* Pointer-following radial surface sheen */}
      {!reduced && (
        <motion.div
          aria-hidden="true"
          style={{ background: bg }}
          className="pointer-events-none absolute -inset-px rounded-[28px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/**
 * Signature circular directional arrow pill inspired by Yi Xiang's bento cards.
 */
export function BentoArrowBadge({
  theme = "dev",
  size = "md",
  className,
}: {
  theme?: BentoTheme;
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-zinc-300 transition-all duration-300",
        size === "sm" ? "h-8 w-8" : "h-9 w-9",
        theme === "creator"
          ? "group-hover:border-[#FF7A45] group-hover:bg-[#FF7A45] group-hover:text-black"
          : theme === "dev"
          ? "group-hover:border-[#CCFF00] group-hover:bg-[#CCFF00] group-hover:text-black"
          : "group-hover:border-white group-hover:bg-white group-hover:text-black",
        className
      )}
    >
      <ArrowUpRight
        className={cn(
          "transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
          size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"
        )}
      />
    </span>
  );
}

/**
 * Viewport-triggered smooth reveal that degrades gracefully under reduced motion.
 */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y, scale: 0.985 }}
      whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: reduced ? 0.2 : 0.62,
        delay: reduced ? 0 : delay,
        ease: APPLE_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered bento grid container & item choreography.
 */
export function StaggerBento({
  children,
  className,
  stagger = 0.065,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: reduced ? 0 : stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerTile({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      variants={{
        hidden: reduced ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.985 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: reduced ? 0.18 : 0.56, ease: APPLE_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Smooth, reduced-motion-safe animated counter for bento metrics.
 */
export function CountUpValue({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(reduced ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setDisplay(value);
      return;
    }

    const start = performance.now();
    const duration = 1050;
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const next = value * eased;
      setDisplay(decimals > 0 ? Number(next.toFixed(decimals)) : Math.round(next));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, decimals, reduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {decimals > 0 ? display.toFixed(decimals) : display.toLocaleString()}
      {suffix}
    </span>
  );
}

/**
 * Live IST studio clock for bento dashboard location cards.
 */
export function LiveClockDisplay({
  className,
  showSeconds = true,
}: {
  className?: string;
  showSeconds?: boolean;
}) {
  const [time, setTime] = useState(showSeconds ? "--:--:--" : "--:--");

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: SITE_CONFIG.timezone,
          hour: "2-digit",
          minute: "2-digit",
          ...(showSeconds ? { second: "2-digit" } : {}),
          hour12: true,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime("IST");
      }
    };
    update();
    const id = window.setInterval(update, showSeconds ? 1000 : 15000);
    return () => window.clearInterval(id);
  }, [showSeconds]);

  return <span className={cn("tabular-nums", className)}>{time}</span>;
}

/**
 * Subtle ambient studio glow orb (static when reduced motion is preferred).
 */
export function AmbientOrb({
  className,
  color = "rgba(204, 255, 0, 0.08)",
}: {
  className?: string;
  color?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      animate={
        reduced
          ? undefined
          : {
              scale: [1, 1.08, 1],
              opacity: [0.55, 0.85, 0.55],
            }
      }
      transition={{
        duration: 9,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{ background: `radial-gradient(circle, ${color} 0%, transparent 70%)` }}
      className={cn("pointer-events-none absolute rounded-full blur-3xl", className)}
    />
  );
}
