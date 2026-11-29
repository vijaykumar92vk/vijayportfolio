"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface KineticTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

export function KineticText({
  text,
  className,
  delay = 0,
  stagger = 0.032,
}: KineticTextProps) {
  const letters = Array.from(text);

  return (
    <span className={cn("inline-flex flex-wrap overflow-hidden", className)} aria-label={text}>
      {letters.map((char, idx) => (
        <motion.span
          key={`${char}-${idx}`}
          aria-hidden="true"
          initial={{ y: "105%", opacity: 0, rotateX: -35 }}
          animate={{ y: "0%", opacity: 1, rotateX: 0 }}
          transition={{
            duration: 0.65,
            delay: delay + idx * stagger,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block will-change-transform"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}
