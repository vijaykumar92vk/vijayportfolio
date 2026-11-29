"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Command } from "lucide-react";
import { useWorld } from "@/context/WorldContext";
import { SITE_CONFIG } from "@/data/portfolio";

export function Footer() {
  const { mode, setCommandOpen, playSfx } = useWorld();

  return (
    <footer className="border-t border-white/10 bg-black/60 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-mono text-xs font-semibold text-white">
            {SITE_CONFIG.name} · TWO WORLDS, ONE SITE
          </p>
          <p className="mt-1 font-mono text-[11px] text-zinc-500">
            Secret: try ↑ ↑ ↓ ↓ ← → ← → B A anywhere on the page.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-xs text-zinc-400">
          <Link href="/" className="hover:text-white">
            /split
          </Link>
          <span>·</span>
          <Link href="/dev" className="hover:text-[#CCFF00]">
            /dev
          </Link>
          <span>·</span>
          <Link href="/create" className="hover:text-[#FF2E88]">
            /create
          </Link>
          <span>·</span>
          <button
            type="button"
            onClick={() => {
              playSfx("paletteOpen");
              setCommandOpen(true);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-zinc-300 hover:text-white"
          >
            <Command className="h-3 w-3" />K
          </button>
          <button
            type="button"
            onClick={() => {
              playSfx("click");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            aria-label="Scroll to top"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-300 hover:text-white"
          >
            <ArrowUp
              className={
                mode === "dev" ? "h-4 w-4 text-[#CCFF00]" : "h-4 w-4 text-[#FF2E88]"
              }
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
