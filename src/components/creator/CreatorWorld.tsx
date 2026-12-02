"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShowreelPlayer } from "@/components/creator/ShowreelPlayer";
import { YouTubeShowcase } from "@/components/creator/YouTubeShowcase";
import { ThumbnailSlider } from "@/components/creator/ThumbnailSlider";
import { ReelsCarousel } from "@/components/creator/ReelsCarousel";
import { SocialMetrics } from "@/components/creator/SocialMetrics";
import { LeadershipAndAwards } from "@/components/creator/LeadershipAndAwards";

export function CreatorWorld() {
  return (
    <motion.div
      key="creator-world"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      data-cursor-zone="content"
      className="relative bg-creator-mesh"
    >
      <ShowreelPlayer />
      <YouTubeShowcase />
      <ThumbnailSlider />
      <ReelsCarousel />
      <SocialMetrics />
      <LeadershipAndAwards />
    </motion.div>
  );
}
