"use client";

import React from "react";
import { motion } from "framer-motion";
import { CreateHeroSection } from "@/components/creator/CreateHeroSection";
import { CreateAboutSection } from "@/components/creator/CreateAboutSection";
import { CreateSkillsDeck } from "@/components/creator/CreateSkillsDeck";
import { YouTubeShowcase } from "@/components/creator/YouTubeShowcase";
import { ReelsCarousel } from "@/components/creator/ReelsCarousel";
import { CreatorPhotoGallery } from "@/components/creator/CreatorPhotoGallery";
import { SocialMetrics } from "@/components/creator/SocialMetrics";
import { ThumbnailSlider } from "@/components/creator/ThumbnailSlider";
import { LeadershipAndAwards } from "@/components/creator/LeadershipAndAwards";
import { APPLE_EASE } from "@/components/ui/motion";

export function CreatorWorld() {
  return (
    <motion.div
      key="creator-world"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.42, ease: APPLE_EASE }}
      data-cursor-zone="content"
      className="bg-creator-mesh relative"
    >
      <CreateHeroSection />
      <CreateAboutSection />
      <CreateSkillsDeck />
      <YouTubeShowcase />
      <ReelsCarousel />
      <CreatorPhotoGallery />
      <SocialMetrics />
      <ThumbnailSlider />
      <LeadershipAndAwards />
    </motion.div>
  );
}
