"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import * as THREE from "three";
import { useWorld } from "@/context/WorldContext";
import { createStudioRobot } from "@/lib/createStudioRobot";

/**
 * Full-screen choreographed 3D robot transition triggered when clicking BUILD on `/`:
 * 1. (0.00s -> 1.05s) Robot sprints in from outside the left edge into center screen.
 * 2. (1.05s -> 1.62s) Turns to face viewer, leans forward & taps the screen glass ONCE.
 * 3. (1.62s -> 2.15s) Pull-in camera zoom animation while routing to `/dev`.
 * 4. (2.15s -> 2.55s) Smooth crossfade into `/dev` where the robot stands on the table.
 */
export function BuildRobotTransition() {
  const router = useRouter();
  const { buildTransitionActive, completeBuildTransition, setMode, playSfx } =
    useWorld();

  const mountRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"run" | "tap" | "pullin" | "reveal">("run");
  const [tapFlash, setTapFlash] = useState(false);

  useEffect(() => {
    if (!buildTransitionActive) {
      setPhase("run");
      setTapFlash(false);
      return;
    }

    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      setMode("dev");
      router.push("/dev");
      completeBuildTransition();
      return;
    }

    // Pre-fetch `/dev` immediately so route transition is instant
    router.prefetch("/dev");

    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 40);
    camera.position.set(0, 1.45, 6.2);
    camera.lookAt(0, 1.35, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Studio three-point lighting matching the matte render look
    const hemiLight = new THREE.HemisphereLight(0xf4f7ff, 0x161820, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(3.5, 5.2, 5.5);
    scene.add(keyLight);

    const rimLeft = new THREE.DirectionalLight(0x60a5fa, 1.3);
    rimLeft.position.set(-4.5, 3.0, -3.0);
    scene.add(rimLeft);

    const rimRight = new THREE.DirectionalLight(0xf472b6, 1.0);
    rimRight.position.set(4.5, 2.4, -3.5);
    scene.add(rimRight);

    const robot = createStudioRobot();
    robot.root.position.set(-6.5, -0.05, 0);
    scene.add(robot.root);

    // Subtle soft foot contact shadow disc following robot while running
    const shadowGeo = new THREE.CircleGeometry(0.68, 28);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.48,
    });
    const footShadow = new THREE.Mesh(shadowGeo, shadowMat);
    footShadow.position.set(-6.5, 0.01, 0);
    scene.add(footShadow);

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const startTime = performance.now();
    let rafId = 0;
    let tapped = false;
    let routed = false;
    let pullStarted = false;
    let revealStarted = false;

    const animate = (now: number) => {
      const t = (now - startTime) / 1000;

      // ---------- PHASE 1: RUN IN FROM LEFT OUTSIDE SCREEN (0.00s -> 1.05s) ----------
      if (t < 1.05) {
        const p = Math.min(1, t / 1.05);
        // Snappy sprint with clean deceleration skid right into center
        const eased = 1 - Math.pow(1 - p, 2.7);
        const startX = -Math.max(5.8, (window.innerWidth / window.innerHeight) * 3.6);
        const currX = startX * (1 - eased);
        robot.root.position.x = currX;
        robot.root.position.z = 0;
        footShadow.position.x = currX;

        // Stride cycle slows cleanly as robot brakes near center
        const runStrength = Math.max(0, 1 - Math.max(0, (p - 0.78) / 0.22));
        const stride = t * 15.5;
        const bounce = Math.abs(Math.sin(stride)) * 0.24 * runStrength;
        robot.root.position.y = bounce;

        // Turn from running-right (+1.28 rad) smoothly to facing camera (0 rad)
        const turnP = Math.max(0, Math.min(1, (p - 0.74) / 0.26));
        const turnEase = 1 - Math.pow(1 - turnP, 3);
        robot.root.rotation.y = 1.28 * (1 - turnEase);

        // Lean torso forward while sprinting
        robot.bodyGroup.rotation.x = 0.24 * runStrength;
        robot.headGroup.rotation.x = -0.14 * runStrength;
        robot.headGroup.rotation.y = 0.25 * (1 - turnEase);

        // Alternating energetic legs & opposite arms
        const legSwing = Math.sin(stride) * 0.85 * runStrength;
        robot.leftLegPivot.rotation.x = legSwing;
        robot.rightLegPivot.rotation.x = -legSwing;
        robot.leftArmPivot.rotation.x = -legSwing * 0.9;
        robot.rightArmPivot.rotation.x = legSwing * 0.9;
        robot.rightForearmPivot.rotation.x = -0.45 * runStrength;

        robot.updateFace("eyes", 0.35 * (1 - turnEase), 0, 0);
      }

      // ---------- PHASE 2: LEAN FORWARD & TAP THE SCREEN ONCE (1.05s -> 1.62s) ----------
      else if (t < 1.62) {
        const local = t - 1.05; // 0 -> 0.57s
        const approach = Math.min(1, local / 0.28);
        const approachEase = 1 - Math.pow(1 - approach, 3);

        robot.root.position.x = 0;
        robot.root.position.y = 0;
        robot.root.position.z = approachEase * 1.9;
        robot.root.rotation.y = 0;
        footShadow.position.set(0, 0.01, robot.root.position.z);

        // Reset legs cleanly
        robot.leftLegPivot.rotation.x *= 0.82;
        robot.rightLegPivot.rotation.x *= 0.82;
        robot.leftArmPivot.rotation.x = 0.12 * approachEase;
        robot.bodyGroup.rotation.x = 0.08 * approachEase;

        // Right arm raises smoothly and pokes forward to TAP the screen glass at local = 0.36s
        let armReach = 0;
        let pokePulse = 0;
        if (local < 0.36) {
          const raiseP = local / 0.36;
          armReach = 1 - Math.pow(1 - raiseP, 3);
        } else {
          // Crisp single tap recoil right after touching glass
          const recoilP = Math.min(1, (local - 0.36) / 0.21);
          armReach = 1 - recoilP * 0.35;
          pokePulse = Math.sin(recoilP * Math.PI) * 0.22;
        }

        robot.rightArmPivot.rotation.x = -1.55 * armReach - pokePulse;
        robot.rightArmPivot.rotation.z = -0.22 * armReach;
        robot.rightForearmPivot.rotation.x = -0.28 * armReach;
        robot.headGroup.rotation.y = 0.08 * armReach;
        robot.headGroup.rotation.x = -0.06 * armReach;

        // Fire single screen tap impact at t = 1.41s (local = 0.36s)
        if (!tapped && local >= 0.35) {
          tapped = true;
          setPhase("tap");
          setTapFlash(true);
          playSfx("switchDev");
        }

        robot.updateFace(tapped ? "code" : "eyes", 0, 0, local > 0.14 && local < 0.22 ? 1 : 0);

        // Micro camera glass recoil right on tap
        if (tapped && local < 0.48) {
          const bump = Math.sin(((local - 0.35) / 0.13) * Math.PI) * 0.14;
          camera.position.z = 6.2 + bump;
        } else {
          camera.position.z = 6.2;
        }
      }

      // ---------- PHASE 3: PULL-IN ZOOM ANIMATION & ROUTE TO /dev (1.62s -> 2.20s) ----------
      else if (t < 2.2) {
        if (!pullStarted) {
          pullStarted = true;
          setPhase("pullin");
        }
        const pullP = Math.min(1, (t - 1.62) / 0.58);
        const pullEase = pullP * pullP * (3 - 2 * pullP);

        // Camera smoothly pulls straight into the screen through the tap point
        camera.position.z = 6.2 - pullEase * 3.1;
        camera.position.y = 1.45 - pullEase * 0.12;
        camera.fov = 42 + pullEase * 18;
        camera.updateProjectionMatrix();

        // Robot lowers arm and leans slightly back into the studio space
        robot.rightArmPivot.rotation.x *= 0.86;
        robot.rightArmPivot.rotation.z *= 0.86;
        robot.bodyGroup.rotation.x *= 0.86;
        robot.root.position.z = 1.9 * (1 - pullEase * 0.4);
        robot.updateFace("code", 0, 0, 0);

        // Navigate seamlessly to `/dev` right at peak pull-in (~1.84s)
        if (!routed && t >= 1.84) {
          routed = true;
          setMode("dev");
          router.push("/dev");
        }
      }

      // ---------- PHASE 4: CROSSFADE REVEAL OF /dev WITH ROBOT ON TABLE (2.20s -> 2.65s) ----------
      else {
        if (!revealStarted) {
          revealStarted = true;
          setPhase("reveal");
        }
        if (t >= 2.68) {
          completeBuildTransition();
          return;
        }
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      robot.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      renderer.dispose();
      container.innerHTML = "";
    };
  }, [buildTransitionActive, completeBuildTransition, playSfx, router, setMode]);

  return (
    <AnimatePresence>
      {buildTransitionActive && (
        <motion.div
          key="build-robot-transition"
          initial={{ opacity: 1 }}
          animate={{
            opacity: phase === "reveal" ? 0 : 1,
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto fixed inset-0 z-[92] overflow-hidden"
        >
          {/* Subtle dim backdrop that pulls inward into dark obsidian during pull-in */}
          <motion.div
            animate={{
              opacity:
                phase === "pullin" || phase === "reveal"
                  ? 0.98
                  : phase === "tap"
                  ? 0.45
                  : 0.25,
              scale: phase === "pullin" ? 1.12 : 1,
            }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 bg-[#050505]"
          />

          {/* Pull-in radial portal ring zooming inward right after screen tap */}
          <AnimatePresence>
            {phase === "pullin" && (
              <motion.div
                key="pullin-aperture"
                initial={{ scale: 2.2, opacity: 0 }}
                animate={{ scale: 0.15, opacity: [0, 0.85, 0] }}
                transition={{ duration: 0.56, ease: [0.65, 0, 0.35, 1] }}
                className="pointer-events-none absolute left-1/2 top-1/2 h-[85vmax] w-[85vmax] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/50 shadow-[0_0_90px_rgba(255,255,255,0.22)]"
              />
            )}
          </AnimatePresence>

          {/* 3D WebGL Robot Canvas */}
          <motion.div
            ref={mountRef}
            animate={{
              scale: phase === "pullin" ? 1.18 : 1,
              opacity: phase === "pullin" ? 0.18 : 1,
            }}
            transition={{ duration: 0.52, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-0 h-full w-full"
          />

          {/* Single Screen Tap Glass Ripple Effect */}
          <AnimatePresence>
            {tapFlash && (
              <div className="pointer-events-none absolute left-[54%] top-[48%] -translate-x-1/2 -translate-y-1/2">
                <motion.div
                  initial={{ scale: 0.1, opacity: 0.95 }}
                  animate={{ scale: 4.2, opacity: 0 }}
                  transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                  className="h-24 w-24 rounded-full border-2 border-white"
                />
                <motion.div
                  initial={{ scale: 0.1, opacity: 0.65 }}
                  animate={{ scale: 2.4, opacity: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute inset-0 rounded-full border border-white/70"
                />
              </div>
            )}
          </AnimatePresence>

          {/* Minimal status caption */}
          <div className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-400">
            {phase === "run" && "> INCOMING // BUILD_UNIT"}
            {phase === "tap" && "> TAP DETECTED // OPENING BUILD WORLD"}
            {(phase === "pullin" || phase === "reveal") &&
              "> ENTERING // BUILD_ENVIRONMENT"}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
