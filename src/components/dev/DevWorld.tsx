"use client";

import React from "react";
import { motion } from "framer-motion";
import { BentoProjects } from "@/components/dev/BentoProjects";
import { LabSection } from "@/components/dev/LabSection";
import { SkillsOrbit } from "@/components/dev/SkillsOrbit";
import { GitHubActivity } from "@/components/dev/GitHubActivity";

export function DevWorld() {
  return (
    <motion.div
      key="dev-world"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      data-cursor-zone="code"
      className="relative bg-dev-grid"
    >
      <BentoProjects />
      <LabSection />
      <SkillsOrbit />
      <GitHubActivity />
    </motion.div>
  );
}
