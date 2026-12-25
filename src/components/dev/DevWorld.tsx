"use client";

import React from "react";
import { motion } from "framer-motion";
import { DevHeroSection } from "@/components/dev/DevHeroSection";
import { DevAboutSection } from "@/components/dev/DevAboutSection";
import { SkillsOrbit } from "@/components/dev/SkillsOrbit";
import { BentoProjects } from "@/components/dev/BentoProjects";
import { LabSection } from "@/components/dev/LabSection";
import { GitHubActivity } from "@/components/dev/GitHubActivity";
import { APPLE_EASE } from "@/components/ui/motion";

export function DevWorld() {
  return (
    <motion.div
      key="dev-world"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.42, ease: APPLE_EASE }}
      data-cursor-zone="code"
      className="relative bg-[#050608]"
    >
      <DevHeroSection />
      <DevAboutSection />
      <SkillsOrbit />
      <BentoProjects />
      <LabSection />
      <GitHubActivity />
    </motion.div>
  );
}
