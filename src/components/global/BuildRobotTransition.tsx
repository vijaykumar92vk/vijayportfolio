"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import * as THREE from "three";
import { useWorld } from "@/context/WorldContext";
import { createStudioRobot } from "@/lib/createStudioRobot";

/**
 * Generates a soft organic luminous glow sprite texture for the 3D portal core.
 */
function createPortalGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(128, 128, 6, 128, 128, 126);
    g.addColorStop(0.0, "rgba(255, 255, 255, 0.95)");
    g.addColorStop(0.22, "rgba(204, 255, 0, 0.45)");
    g.addColorStop(0.52, "rgba(0, 229, 255, 0.22)");
    g.addColorStop(0.8, "rgba(10, 20, 28, 0.08)");
    g.addColorStop(1.0, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Choreographed 3D transition triggered when clicking BUILD on the gateway page:
 * 1. (0.00s -> 1.15s) Compact robot walks briskly in from off-screen left along the bottom edge.
 * 2. (1.15s -> 1.68s) Stops at bottom-center, turns toward you, and taps the screen glass ONCE.
 * 3. (1.68s -> 2.65s) Natural 3D dimensional portal blooms open at the tap point and smoothly
 *    pulls the viewer through swirling depth rings & light motes into `/dev`.
 * 4. (2.65s -> 3.10s) Seamless soft light handoff into `/dev` where the robot stands on the table.
 */
export function BuildRobotTransition() {
  const router = useRouter();
  const { buildTransitionActive, completeBuildTransition, setMode, playSfx } =
    useWorld();

  const mountRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"walk" | "tap" | "portal" | "emerge">(
    "walk"
  );
  const [tapRipple, setTapRipple] = useState(false);

  useEffect(() => {
    if (!buildTransitionActive) {
      setPhase("walk");
      setTapRipple(false);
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

    router.prefetch("/dev");

    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    // Camera framed so floorY = -1.48 places the compact robot cleanly along the bottom side
    const baseCamY = 1.05;
    const baseCamZ = 7.2;
    camera.position.set(0, baseCamY, baseCamZ);
    camera.lookAt(0, 0.85, 0);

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

    // Three-point studio lighting
    const hemiLight = new THREE.HemisphereLight(0xf4f7ff, 0x161820, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.15);
    keyLight.position.set(3.4, 5.4, 5.8);
    scene.add(keyLight);

    const rimLeft = new THREE.DirectionalLight(0x38bdf8, 1.35);
    rimLeft.position.set(-4.5, 2.8, -3.0);
    scene.add(rimLeft);

    const rimRight = new THREE.DirectionalLight(0xf472b6, 1.0);
    rimRight.position.set(4.5, 2.2, -3.5);
    scene.add(rimRight);

    // Compact robot along bottom side of screen
    const floorY = -1.46;
    const robotScale = 0.62;
    const robot = createStudioRobot();
    robot.root.scale.setScalar(robotScale);
    const startX = -Math.max(5.8, (width / Math.max(1, height)) * 3.65);
    robot.root.position.set(startX, floorY, 0);
    scene.add(robot.root);

    // Soft grounded shadow under compact boots
    const shadowGeo = new THREE.CircleGeometry(0.45, 24);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.45,
    });
    const footShadow = new THREE.Mesh(shadowGeo, shadowMat);
    footShadow.position.set(startX, floorY + 0.01, 0);
    scene.add(footShadow);

    // ================= 3D INTERDIMENSIONAL PORTAL SYSTEM =================
    const portalGroup = new THREE.Group();
    portalGroup.position.set(0, 0.55, -2.5);
    portalGroup.visible = false;
    scene.add(portalGroup);

    const portalDisposables: { dispose: () => void }[] = [];

    // 1) Soft luminous core halo sprite
    const glowTex = createPortalGlowTexture();
    portalDisposables.push(glowTex);
    const glowSpriteMat = new THREE.SpriteMaterial({
      map: glowTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    portalDisposables.push(glowSpriteMat);
    const portalGlow = new THREE.Sprite(glowSpriteMat);
    portalGlow.scale.set(0.1, 0.1, 1);
    portalGlow.position.z = -10;
    portalGroup.add(portalGlow);

    // 2) 14 layered 3D dimensional vortex rings extending deep into -Z
    const portalRings: {
      mesh: THREE.Mesh;
      mat: THREE.MeshBasicMaterial;
      baseZ: number;
      rotSpeed: number;
    }[] = [];

    const ringCount = 14;
    for (let i = 0; i < ringCount; i++) {
      const radius = 1.65 + i * 0.16;
      const tube = 0.016 + (i % 3 === 0 ? 0.012 : 0);
      const geo = new THREE.TorusGeometry(radius, tube, 10, 64);
      const tint =
        i % 3 === 0 ? 0xccff00 : i % 3 === 1 ? 0x00e5ff : 0xffffff;
      const mat = new THREE.MeshBasicMaterial({
        color: tint,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      portalDisposables.push(geo, mat);
      const mesh = new THREE.Mesh(geo, mat);
      const baseZ = -i * 1.15;
      mesh.position.z = baseZ;
      portalGroup.add(mesh);
      portalRings.push({
        mesh,
        mat,
        baseZ,
        rotSpeed: (i % 2 === 0 ? 1 : -1) * (0.4 + (i % 4) * 0.25),
      });
    }

    // 3) 260 swirling dimensional warp light motes rushing past camera during pull-in
    const moteCount = 260;
    const motePositions = new Float32Array(moteCount * 3);
    const moteColors = new Float32Array(moteCount * 3);
    const moteMeta: { angle: number; radius: number; z: number; speed: number }[] =
      [];

    const cLime = new THREE.Color(0xccff00);
    const cCyan = new THREE.Color(0x00e5ff);
    const cWhite = new THREE.Color(0xffffff);

    for (let i = 0; i < moteCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.65 + Math.random() * 3.8;
      const z = -Math.random() * 19;
      const speed = 7 + Math.random() * 10;
      moteMeta.push({ angle, radius, z, speed });

      motePositions[i * 3] = Math.cos(angle) * radius;
      motePositions[i * 3 + 1] = Math.sin(angle) * radius;
      motePositions[i * 3 + 2] = z;

      const pick = i % 3 === 0 ? cLime : i % 3 === 1 ? cCyan : cWhite;
      moteColors[i * 3] = pick.r;
      moteColors[i * 3 + 1] = pick.g;
      moteColors[i * 3 + 2] = pick.b;
    }

    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(motePositions, 3)
    );
    moteGeo.setAttribute("color", new THREE.BufferAttribute(moteColors, 3));
    const moteMat = new THREE.PointsMaterial({
      size: 0.09,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    portalDisposables.push(moteGeo, moteMat);
    const portalMotes = new THREE.Points(moteGeo, moteMat);
    portalGroup.add(portalMotes);

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const startTime = performance.now();
    let lastNow = startTime;
    let rafId = 0;
    let tapped = false;
    let portalStarted = false;
    let routed = false;
    let emergeStarted = false;

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;
      const t = (now - startTime) / 1000;

      // ---------- PHASE 1: BRISK WALK ALONG BOTTOM FROM LEFT (0.00s -> 1.15s) ----------
      if (t < 1.15) {
        const p = Math.min(1, t / 1.15);
        // Smooth brisk purposeful walk settling cleanly at bottom-center
        const walkEase = 1 - Math.pow(1 - p, 2.35);
        const currX = startX * (1 - walkEase);
        robot.root.position.x = currX;
        robot.root.position.z = 0;
        footShadow.position.x = currX;

        const walkActive = Math.max(0, 1 - Math.max(0, (p - 0.8) / 0.2));
        // Brisk walking pace (not a high jump sprint)
        const stride = t * 13.8;
        const stepBob = Math.abs(Math.sin(stride)) * 0.08 * walkActive;
        robot.root.position.y = floorY + stepBob;

        // Turn naturally from walking right (+1.22 rad) to facing user (0 rad)
        const turnP = Math.max(0, Math.min(1, (p - 0.76) / 0.24));
        const turnEase = 1 - Math.pow(1 - turnP, 3);
        robot.root.rotation.y = 1.22 * (1 - turnEase);

        // Grounded brisk walking posture (subtle lean + natural hip sway)
        robot.bodyGroup.rotation.x = 0.12 * walkActive;
        robot.bodyGroup.rotation.z = Math.sin(stride) * 0.055 * walkActive;
        robot.headGroup.rotation.x = -0.06 * walkActive;
        robot.headGroup.rotation.y = 0.22 * (1 - turnEase);

        const legSwing = Math.sin(stride) * 0.68 * walkActive;
        robot.leftLegPivot.rotation.x = legSwing;
        robot.rightLegPivot.rotation.x = -legSwing;
        robot.leftArmPivot.rotation.x = -legSwing * 0.78;
        robot.rightArmPivot.rotation.x = legSwing * 0.78;
        robot.rightForearmPivot.rotation.x = -0.26 * walkActive;

        robot.updateFace("eyes", 0.3 * (1 - turnEase), 0.1, 0);
      }

      // ---------- PHASE 2: LOOK UP & TAP THE SCREEN ONCE (1.15s -> 1.68s) ----------
      else if (t < 1.68) {
        const local = t - 1.15; // 0 -> 0.53s
        const stepForward = Math.min(1, local / 0.24);
        const stepEase = 1 - Math.pow(1 - stepForward, 3);

        robot.root.position.x = 0;
        robot.root.position.y = floorY;
        robot.root.position.z = stepEase * 2.15;
        robot.root.rotation.y = 0;
        footShadow.position.set(0, floorY + 0.01, robot.root.position.z);

        robot.leftLegPivot.rotation.x *= 0.8;
        robot.rightLegPivot.rotation.x *= 0.8;
        robot.bodyGroup.rotation.z *= 0.8;
        robot.bodyGroup.rotation.x = 0.06 * stepEase;
        robot.leftArmPivot.rotation.x = 0.1 * stepEase;

        // Right arm reaches smoothly up & forward to tap screen glass once at local = 0.33s
        let armReach = 0;
        let tapKick = 0;
        if (local < 0.33) {
          const rP = local / 0.33;
          armReach = 1 - Math.pow(1 - rP, 3);
        } else {
          const rec = Math.min(1, (local - 0.33) / 0.2);
          armReach = 1 - rec * 0.3;
          tapKick = Math.sin(rec * Math.PI) * 0.2;
        }

        robot.rightArmPivot.rotation.x = -1.78 * armReach - tapKick;
        robot.rightArmPivot.rotation.z = -0.18 * armReach;
        robot.rightForearmPivot.rotation.x = -0.22 * armReach;
        // Look up toward the viewer/screen while tapping from the bottom
        robot.headGroup.rotation.x = -0.22 * stepEase;
        robot.headGroup.rotation.y = 0.06 * armReach;

        if (!tapped && local >= 0.32) {
          tapped = true;
          setPhase("tap");
          setTapRipple(true);
          playSfx("switchDev");
        }

        robot.updateFace(
          tapped ? "code" : "eyes",
          0,
          -0.25,
          local > 0.12 && local < 0.19 ? 1 : 0
        );

        // Delicate tactile glass recoil on tap
        if (tapped && local < 0.46) {
          const bump = Math.sin(((local - 0.32) / 0.14) * Math.PI) * 0.12;
          camera.position.z = baseCamZ + bump;
        } else {
          camera.position.z = baseCamZ;
        }
      }

      // ---------- PHASE 3: NATURAL OTHER-WORLD PORTAL PULL-IN (1.68s -> 2.66s) ----------
      else if (t < 2.66) {
        if (!portalStarted) {
          portalStarted = true;
          setPhase("portal");
          portalGroup.visible = true;
        }

        const p = Math.min(1, (t - 1.68) / 0.98);
        // Natural gravitational acceleration curve: gentle organic bloom -> accelerating pull-through
        const bloom = 1 - Math.pow(1 - Math.min(1, p / 0.36), 3);
        const glide = p * p * (3 - 2 * p);
        const accel = Math.pow(p, 2.2);

        // Camera smoothly glides forward through the 3D dimensional portal with organic dolly-FOV warp
        camera.position.z = baseCamZ - accel * 8.4;
        camera.position.y = baseCamY - glide * 0.45;
        camera.fov = 40 + accel * 34;
        camera.lookAt(0, 0.55, -8);
        camera.updateProjectionMatrix();

        // Robot smoothly lowers arm and gets gently carried along into the portal depth
        robot.rightArmPivot.rotation.x *= 0.88;
        robot.rightArmPivot.rotation.z *= 0.88;
        robot.headGroup.rotation.x *= 0.9;
        robot.root.position.y = floorY + glide * 0.35;
        robot.root.position.z = 2.15 - accel * 3.4;
        robot.root.rotation.y = glide * 0.35;
        footShadow.material.opacity = Math.max(0, 0.45 * (1 - p * 2.2));
        robot.updateFace("code", 0, 0, 0);

        // Animate 3D dimensional portal rings swirling & rushing smoothly around the camera
        const portalFadeOut = p > 0.82 ? Math.max(0, 1 - (p - 0.82) / 0.18) : 1;
        for (let i = 0; i < portalRings.length; i++) {
          const ring = portalRings[i];
          const depthProgress = (p * 11.5 + i * 0.4) % ringCount;
          const zPos = -14 + depthProgress * 1.45;
          ring.mesh.position.z = zPos;
          ring.mesh.rotation.z += dt * ring.rotSpeed * (1 + accel * 2.6);
          const s = 0.25 + bloom * 0.95;
          ring.mesh.scale.setScalar(s);

          const depthAlpha = Math.max(0, 1 - Math.abs(zPos + 4) / 11);
          ring.mat.opacity = bloom * depthAlpha * 0.62 * portalFadeOut;
        }

        // Luminous portal core swells organically as you cross the threshold
        const glowScale = 2.5 + bloom * 5.2 + accel * 7.5;
        portalGlow.scale.set(glowScale, glowScale, 1);
        glowSpriteMat.opacity = bloom * (0.48 + accel * 0.45) * portalFadeOut;

        // Swirling warp motes rush naturally past the lens
        const posAttr = moteGeo.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < moteCount; i++) {
          const m = moteMeta[i];
          m.angle += dt * (0.65 + accel * 1.6);
          m.z += dt * m.speed * (0.55 + accel * 2.8);
          if (m.z > 6) m.z -= 21;
          posAttr.setXYZ(
            i,
            Math.cos(m.angle) * m.radius * (0.6 + bloom * 0.55),
            Math.sin(m.angle) * m.radius * (0.6 + bloom * 0.55),
            m.z
          );
        }
        posAttr.needsUpdate = true;
        moteMat.opacity = bloom * 0.85 * portalFadeOut;

        // Route into `/dev` seamlessly right as we cross the bright portal threshold
        if (!routed && t >= 2.28) {
          routed = true;
          setMode("dev");
          router.push("/dev");
        }
      }

      // ---------- PHASE 4: ORGANIC EMERGENCE ONTO /dev BUILD WORLD (2.66s -> 3.12s) ----------
      else {
        if (!emergeStarted) {
          emergeStarted = true;
          setPhase("emerge");
        }
        if (t >= 3.14) {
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
      portalDisposables.forEach((d) => d.dispose());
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
          animate={{ opacity: phase === "emerge" ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto fixed inset-0 z-[92] overflow-hidden"
        >
          {/* Soft dark dimensional vignette that deepens organically as the portal opens */}
          <motion.div
            animate={{
              opacity:
                phase === "portal" || phase === "emerge"
                  ? 0.96
                  : phase === "tap"
                  ? 0.34
                  : 0.14,
            }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 bg-[#050505]"
            style={{
              background:
                phase === "portal" || phase === "emerge"
                  ? "radial-gradient(circle at 50% 52%, rgba(8, 18, 22, 0.78) 0%, rgba(5, 5, 5, 0.98) 70%)"
                  : "radial-gradient(circle at 50% 65%, rgba(5, 5, 5, 0.15) 0%, rgba(5, 5, 5, 0.65) 100%)",
            }}
          />

          {/* 3D WebGL Compact Robot + Interdimensional Portal Canvas */}
          <div ref={mountRef} className="absolute inset-0 h-full w-full" />

          {/* Single Screen-Tap Glass Ripple right at lower-center hand tap point */}
          <AnimatePresence>
            {tapRipple && (
              <div className="pointer-events-none absolute left-[52%] top-[68%] -translate-x-1/2 -translate-y-1/2">
                <motion.div
                  initial={{ scale: 0.12, opacity: 0.9 }}
                  animate={{ scale: 3.4, opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="h-20 w-20 rounded-full border border-white/90"
                />
                <motion.div
                  initial={{ scale: 0.12, opacity: 0.6 }}
                  animate={{ scale: 2.2, opacity: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute inset-0 rounded-full border border-[#00E5FF]/70"
                />
              </div>
            )}
          </AnimatePresence>

          {/* Soft atmospheric light bloom right at portal threshold handoff */}
          <AnimatePresence>
            {phase === "portal" && (
              <motion.div
                key="portal-bloom"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: [0, 0.22, 0.42, 0], scale: [0.6, 1.15, 1.9, 2.3] }}
                transition={{ duration: 0.98, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute left-1/2 top-1/2 h-[65vmax] w-[65vmax] -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,255,255,0.55) 0%, rgba(0,229,255,0.28) 32%, rgba(204,255,0,0.14) 55%, transparent 74%)",
                }}
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
