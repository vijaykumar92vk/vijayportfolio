"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

/* 1. Aceternity Spotlight Beam SVG */
export function Spotlight({
  className,
  fill = "white",
}: {
  className?: string;
  fill?: string;
}) {
  return (
    <svg
      className={cn(
        "pointer-events-none absolute z-[1] h-[150%] w-[138%] animate-spotlight opacity-0 lg:w-[84%]",
        className
      )}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 3787 2842"
      fill="none"
      aria-hidden="true"
    >
      <g filter="url(#aceternity-spotlight)">
        <ellipse
          cx="1924.71"
          cy="273.501"
          rx="1924.71"
          ry="273.501"
          transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
          fill={fill}
          fillOpacity="0.18"
        />
      </g>
      <defs>
        <filter
          id="aceternity-spotlight"
          x="0.860352"
          y="0.838989"
          width="3785.16"
          height="2840.26"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feGaussianBlur
            stdDeviation="151"
            result="effect1_foregroundBlur_1065_8"
          />
        </filter>
      </defs>
    </svg>
  );
}

/* 2. Aceternity FlipWords Kinetic Role Switcher */
export function FlipWords({
  words,
  duration = 2800,
  className,
}: {
  words: string[];
  duration?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, reduced ? duration * 1.6 : duration);
    return () => window.clearInterval(id);
  }, [words.length, duration, reduced]);

  const current = words[index];

  return (
    <span className={cn("relative inline-block overflow-hidden align-bottom", className)}>
      <AnimatePresence mode="wait">
        <motion.span
          key={current}
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14, filter: "blur(6px)" }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -14, filter: "blur(6px)" }}
          transition={{ duration: reduced ? 0.16 : 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {current}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* 3. Aceternity SpotlightCard — Smooth pointer-tracking radial sheen + hairline border */
export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(255, 255, 255, 0.08)",
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  onClick?: () => void;
}) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
  };

  const bg = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0A0B0E]/90 transition-colors duration-300 hover:border-white/[0.18]",
        className
      )}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: bg }}
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/* 4. Aceternity MovingBorderButton — Traveling conic beam CTA pill */
export function MovingBorderButton({
  children,
  onClick,
  className,
  innerClassName,
  beamColor = "#38BDF8",
  type = "button",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  innerClassName?: string;
  beamColor?: string;
  type?: "button" | "submit";
}) {
  const reduced = useReducedMotion();
  return (
    <button
      type={type}
      onClick={onClick}
      className={cn(
        "group relative inline-flex overflow-hidden rounded-full p-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050608]",
        className
      )}
    >
      <span
        aria-hidden="true"
        style={{
          background: reduced
            ? `linear-gradient(135deg, ${beamColor}66, rgba(255,255,255,0.25))`
            : `conic-gradient(from 90deg at 50% 50%, transparent 0%, transparent 72%, ${beamColor} 88%, #FFFFFF 96%, transparent 100%)`,
        }}
        className={cn(
          "absolute inset-[-180%] opacity-85 transition-opacity group-hover:opacity-100",
          !reduced && "animate-border-spin"
        )}
      />
      <span
        className={cn(
          "relative inline-flex h-full w-full items-center justify-center gap-2 rounded-full bg-[#0A0B0F] px-5 py-2.5 font-mono text-xs font-medium text-white backdrop-blur-xl transition-colors duration-300 group-hover:bg-[#12141B]",
          innerClassName
        )}
      >
        {children}
      </span>
    </button>
  );
}

/* 5. Aceternity TracingBeam — Scroll-linked vertical luminous progress rail */
export function TracingBeam({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 70%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
  });

  const scaleY = useTransform(smoothProgress, [0, 1], [0.04, 1]);
  const dotTop = useTransform(smoothProgress, [0, 1], ["2%", "98%"]);

  return (
    <div ref={ref} className={cn("relative pl-0 md:pl-10", className)}>
      {/* Vertical Aceternity Beam Track (desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-2 top-4 hidden w-[2px] md:block"
      >
        <div className="h-full w-full rounded-full bg-white/[0.07]" />
        <motion.div
          style={{ scaleY, transformOrigin: "top" }}
          className="absolute inset-0 rounded-full bg-gradient-to-b from-white via-[#38BDF8] to-[#CCFF00]"
        />
        <motion.span
          style={{ top: dotTop }}
          className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-[#0A0B0E] shadow-[0_0_14px_rgba(56,189,248,0.85)]"
        />
      </div>
      {children}
    </div>
  );
}
