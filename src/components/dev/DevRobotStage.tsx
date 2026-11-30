"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { createStudioRobot, RobotFaceMode } from "@/lib/createStudioRobot";
import { useWorld } from "@/context/WorldContext";

const FACE_MODES: RobotFaceMode[] = ["eyes", "code", "brackets", "happy"];

/**
 * Interactive 3D studio robot standing firmly on a sleek dark studio desk/table
 * in the `/dev` Build hero. Tracks the visitor's mouse cursor, blinks naturally,
 * and waves + cycles OLED faceplate modes when clicked.
 */
export function DevRobotStage() {
  const { playSfx } = useWorld();
  const mountRef = useRef<HTMLDivElement>(null);
  const [faceModeIdx, setFaceModeIdx] = useState(0);
  const waveTriggerRef = useRef(0);
  const faceModeRef = useRef<RobotFaceMode>("eyes");

  useEffect(() => {
    faceModeRef.current = FACE_MODES[faceModeIdx];
  }, [faceModeIdx]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = container.clientWidth || 520;
    let height = container.clientHeight || 440;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 35);
    camera.position.set(0, 1.85, 5.85);
    camera.lookAt(0, 1.12, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Three-point studio lighting + soft tabletop sheen
    const hemi = new THREE.HemisphereLight(0xf8fafc, 0x111318, 1.1);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(3.2, 5.5, 4.8);
    scene.add(key);

    const rimCyan = new THREE.DirectionalLight(0x38bdf8, 1.25);
    rimCyan.position.set(-4.2, 3.2, -3.2);
    scene.add(rimCyan);

    const rimWarm = new THREE.DirectionalLight(0xf472b6, 0.95);
    rimWarm.position.set(4.0, 2.4, -3.4);
    scene.add(rimWarm);

    // ================= STUDIO TABLE =================
    const tableGroup = new THREE.Group();
    scene.add(tableGroup);

    const tableTopGeo = new RoundedBoxGeometry(4.6, 0.22, 2.4, 3, 0.05);
    const tableTopMat = new THREE.MeshStandardMaterial({
      color: 0x121418,
      roughness: 0.34,
      metalness: 0.55,
    });
    const tableTop = new THREE.Mesh(tableTopGeo, tableTopMat);
    tableTop.position.set(0, -0.11, 0);
    tableGroup.add(tableTop);

    // Sleek brushed metallic front trim edge along the table lip
    const trimGeo = new THREE.BoxGeometry(4.52, 0.025, 0.03);
    const trimMat = new THREE.MeshStandardMaterial({
      color: 0x52525b,
      emissive: 0xccff00,
      emissiveIntensity: 0.28,
      roughness: 0.3,
      metalness: 0.8,
    });
    const frontTrim = new THREE.Mesh(trimGeo, trimMat);
    frontTrim.position.set(0, -0.02, 1.19);
    tableGroup.add(frontTrim);

    // Subtle dark table legs descending below the tabletop
    const legGeo = new THREE.CylinderGeometry(0.08, 0.07, 1.4, 16);
    const legMat = new THREE.MeshStandardMaterial({
      color: 0x0b0c0f,
      roughness: 0.55,
      metalness: 0.65,
    });
    const tableLegs: THREE.Mesh[] = [];
    [
      [-1.85, -0.9, 0.78],
      [1.85, -0.9, 0.78],
      [-1.85, -0.9, -0.78],
      [1.85, -0.9, -0.78],
    ].forEach(([lx, ly, lz]) => {
      const m = new THREE.Mesh(legGeo, legMat);
      m.position.set(lx, ly, lz);
      tableGroup.add(m);
      tableLegs.push(m);
    });

    // Soft contact shadow directly under robot's boots on top of the table (y = 0.004)
    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext("2d")!;
    const sGrad = sCtx.createRadialGradient(128, 128, 10, 128, 128, 120);
    sGrad.addColorStop(0, "rgba(0, 0, 0, 0.85)");
    sGrad.addColorStop(0.55, "rgba(0, 0, 0, 0.38)");
    sGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    sCtx.fillStyle = sGrad;
    sCtx.fillRect(0, 0, 256, 256);

    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowPlaneGeo = new THREE.PlaneGeometry(1.75, 1.15);
    shadowPlaneGeo.rotateX(-Math.PI / 2);
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const contactShadow = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    contactShadow.position.set(0, 0.005, 0.04);
    tableGroup.add(contactShadow);

    // Subtle desk accessory: miniature sleek dark dev display puck on right edge of table
    const dockGeo = new RoundedBoxGeometry(0.52, 0.08, 0.34, 2, 0.02);
    const dockMat = new THREE.MeshStandardMaterial({
      color: 0x1c1e24,
      roughness: 0.4,
      metalness: 0.6,
    });
    const dock = new THREE.Mesh(dockGeo, dockMat);
    dock.position.set(1.42, 0.04, 0.38);
    dock.rotation.y = -0.28;
    tableGroup.add(dock);

    const dockLedGeo = new THREE.BoxGeometry(0.28, 0.015, 0.015);
    const dockLedMat = new THREE.MeshBasicMaterial({ color: 0xccff00 });
    const dockLed = new THREE.Mesh(dockLedGeo, dockLedMat);
    dockLed.position.set(1.4, 0.055, 0.55);
    dockLed.rotation.y = -0.28;
    tableGroup.add(dockLed);

    // ================= ROBOT STANDING ON TABLE (y = 0) =================
    const robot = createStudioRobot();
    robot.root.scale.setScalar(0.84);
    robot.root.position.set(0, 0, 0);
    scene.add(robot.root);

    // Pointer tracking across entire window
    const pointer = { tx: 0, ty: 0, cx: 0, cy: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      pointer.tx = Math.max(-1.2, Math.min(1.2, nx));
      pointer.ty = Math.max(-1, Math.min(1, ny));
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      width = container.clientWidth || 520;
      height = container.clientHeight || 440;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let last = performance.now();
    let nextBlinkAt = performance.now() + 2600;
    let blinkAmount = 0;

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const sec = now * 0.001;

      const ease = 1 - Math.exp(-7 * dt);
      pointer.cx += (pointer.tx - pointer.cx) * ease;
      pointer.cy += (pointer.ty - pointer.cy) * ease;

      // Natural blinking cycle
      if (!reducedMotion && now >= nextBlinkAt) {
        const blinkElapsed = (now - nextBlinkAt) / 1000;
        if (blinkElapsed < 0.16) {
          blinkAmount = Math.sin((blinkElapsed / 0.16) * Math.PI);
        } else {
          blinkAmount = 0;
          nextBlinkAt = now + 2600 + Math.random() * 2800;
        }
      }

      // Subtle alive standing posture on the table (boots remain planted at y = 0!)
      const breath = reducedMotion ? 0 : Math.sin(sec * 2.1) * 0.022;
      robot.bodyGroup.position.y = 0.62 + breath;
      robot.bodyGroup.rotation.y = pointer.cx * 0.14;
      robot.bodyGroup.rotation.z = reducedMotion ? 0 : Math.sin(sec * 1.1) * 0.018;

      // Head tracks cursor smoothly (just like the reference ChainGPT robot!)
      robot.headGroup.rotation.y = pointer.cx * 0.42;
      robot.headGroup.rotation.x = pointer.cy * 0.24;
      robot.headGroup.rotation.z = -pointer.cx * 0.06;

      // Friendly wave when clicked
      const waveElapsed = (now - waveTriggerRef.current) / 1000;
      if (!reducedMotion && waveTriggerRef.current > 0 && waveElapsed < 1.15) {
        const wp = waveElapsed / 1.15;
        const env = Math.sin(wp * Math.PI);
        robot.rightArmPivot.rotation.x = -2.35 * env;
        robot.rightArmPivot.rotation.z =
          (0.35 + Math.sin(waveElapsed * 18) * 0.28) * env;
        robot.rightForearmPivot.rotation.x = -0.35 * env;
      } else {
        // Relaxed idle arms on table
        robot.rightArmPivot.rotation.x =
          (reducedMotion ? 0 : Math.sin(sec * 1.7) * 0.05) + 0.06;
        robot.rightArmPivot.rotation.z = 0.08;
        robot.rightForearmPivot.rotation.x = -0.14;
      }

      robot.leftArmPivot.rotation.x =
        (reducedMotion ? 0 : Math.cos(sec * 1.6) * 0.05) + 0.06;
      robot.leftArmPivot.rotation.z = -0.08;

      // Update OLED screen eyes / expression
      robot.updateFace(
        faceModeRef.current,
        pointer.cx * 0.85,
        pointer.cy * 0.75,
        blinkAmount
      );

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      resizeObserver.disconnect();
      robot.dispose();
      tableTopGeo.dispose();
      tableTopMat.dispose();
      trimGeo.dispose();
      trimMat.dispose();
      legGeo.dispose();
      legMat.dispose();
      shadowTex.dispose();
      shadowPlaneGeo.dispose();
      shadowPlaneMat.dispose();
      dockGeo.dispose();
      dockMat.dispose();
      dockLedGeo.dispose();
      dockLedMat.dispose();
      renderer.dispose();
      container.innerHTML = "";
    };
  }, []);

  const handleRobotClick = () => {
    playSfx("click");
    waveTriggerRef.current = performance.now();
    setFaceModeIdx((i) => (i + 1) % FACE_MODES.length);
  };

  return (
    <div className="relative flex flex-col items-center">
      <div
        ref={mountRef}
        onClick={handleRobotClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleRobotClick();
          }
        }}
        aria-label="Interactive 3D Build Robot standing on studio table. Click to wave and cycle display mode."
        className="relative h-[360px] w-full max-w-[540px] cursor-pointer sm:h-[430px]"
      />
      <div className="mt-1 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
        <span className="h-1.5 w-1.5 rounded-full bg-[#CCFF00]" />
        <span>
          BUILD_UNIT // {FACE_MODES[faceModeIdx].toUpperCase()} — CLICK TO WAVE
        </span>
      </div>
    </div>
  );
}
