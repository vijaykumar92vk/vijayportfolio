import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type RobotFaceMode = "eyes" | "code" | "happy" | "brackets";

export interface StudioRobotRig {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  headGroup: THREE.Group;
  leftArmPivot: THREE.Group;
  rightArmPivot: THREE.Group;
  rightForearmPivot: THREE.Group;
  leftLegPivot: THREE.Group;
  rightLegPivot: THREE.Group;
  updateFace: (
    mode: RobotFaceMode,
    lookX: number,
    lookY: number,
    blink: number
  ) => void;
  dispose: () => void;
}

/**
 * Generates a smooth iridescent rainbow-spectrum texture for the front monitor bezel,
 * inspired by the ChainGPT reference robot's prismatic matte-lit rim.
 */
function createRainbowBezelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0.0, "#38BDF8"); // cyan-sky top-left
    grad.addColorStop(0.24, "#6366F1"); // indigo
    grad.addColorStop(0.46, "#EC4899"); // vivid magenta
    grad.addColorStop(0.68, "#F97316"); // warm sunset orange
    grad.addColorStop(0.86, "#FACC15"); // warm amber-gold
    grad.addColorStop(1.0, "#38BDF8"); // loop back to cyan
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Draws the robot's OLED faceplate onto a 256x256 canvas texture.
 */
function drawRobotFace(
  ctx: CanvasRenderingContext2D,
  mode: RobotFaceMode,
  lookX: number,
  lookY: number,
  blink: number
) {
  const w = ctx.canvas.width;
  const h = ctx.canvas.height;

  // Deep glossy OLED black screen
  ctx.fillStyle = "#040507";
  ctx.fillRect(0, 0, w, h);

  // Subtle top-left glass reflection sheen
  const sheen = ctx.createLinearGradient(0, 0, w * 0.7, h * 0.7);
  sheen.addColorStop(0, "rgba(255,255,255,0.06)");
  sheen.addColorStop(0.5, "rgba(255,255,255,0)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, h);

  const offsetX = Math.max(-1, Math.min(1, lookX)) * 18;
  const offsetY = Math.max(-1, Math.min(1, lookY)) * 14;

  ctx.save();
  ctx.translate(w * 0.5 + offsetX, h * 0.5 + offsetY);

  if (mode === "eyes") {
    const eyeH = Math.max(4, 34 * (1 - blink * 0.92));
    const eyeW = 30;
    const gap = 38;
    const radius = Math.min(13, eyeH * 0.45);

    ctx.shadowColor = "rgba(255, 255, 255, 0.72)";
    ctx.shadowBlur = 16;
    ctx.fillStyle = "#FFFFFF";

    const drawRoundEye = (cx: number, cy: number) => {
      const x = cx - eyeW * 0.5;
      const y = cy - eyeH * 0.5;
      ctx.beginPath();
      ctx.roundRect(x, y, eyeW, eyeH, radius);
      ctx.fill();
    };

    drawRoundEye(-gap, 0);
    drawRoundEye(gap, 0);
  } else if (mode === "code") {
    ctx.shadowColor = "rgba(255, 255, 255, 0.75)";
    ctx.shadowBlur = 18;
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 11;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // > symbol
    ctx.beginPath();
    ctx.moveTo(-48, -28);
    ctx.lineTo(-10, 0);
    ctx.lineTo(-48, 28);
    ctx.stroke();

    // _ underscore
    ctx.beginPath();
    ctx.moveTo(8, 26);
    ctx.lineTo(54, 26);
    ctx.stroke();
  } else if (mode === "brackets") {
    ctx.shadowColor = "rgba(255, 255, 255, 0.75)";
    ctx.shadowBlur = 16;
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 68px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("</>", 0, 4);
  } else if (mode === "happy") {
    ctx.shadowColor = "rgba(255, 255, 255, 0.75)";
    ctx.shadowBlur = 16;
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 11;
    ctx.lineCap = "round";

    // Left ^ arch
    ctx.beginPath();
    ctx.arc(-38, 12, 20, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();

    // Right ^ arch
    ctx.beginPath();
    ctx.arc(38, 12, 20, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Builds the articulated 3D studio robot whose boots sit cleanly at y = 0.
 * Shared between the running/tap transition and the interactive /dev table stage.
 */
export function createStudioRobot(): StudioRobotRig {
  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  // Satin matte titanium ceramic body material (matching reference render)
  const bodyMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xd0d1d6,
      roughness: 0.42,
      metalness: 0.2,
    })
  );

  // Subtle darker titanium accent for chest trim & inner panels
  const trimMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x8f929b,
      roughness: 0.48,
      metalness: 0.35,
    })
  );

  // Anodized dark charcoal for joints, headphones, soles & visor recess
  const darkMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x191a1f,
      roughness: 0.48,
      metalness: 0.45,
    })
  );

  // Prismatic iridescent monitor bezel
  const rainbowTex = track(createRainbowBezelTexture());
  const bezelMat = track(
    new THREE.MeshStandardMaterial({
      map: rainbowTex,
      emissiveMap: rainbowTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.55,
      roughness: 0.25,
      metalness: 0.3,
    })
  );

  // Dynamic OLED face texture
  const faceCanvas = document.createElement("canvas");
  faceCanvas.width = 256;
  faceCanvas.height = 256;
  const faceCtx = faceCanvas.getContext("2d")!;
  drawRobotFace(faceCtx, "eyes", 0, 0, 0);

  const faceTex = track(new THREE.CanvasTexture(faceCanvas));
  faceTex.colorSpace = THREE.SRGBColorSpace;

  const screenMat = track(
    new THREE.MeshStandardMaterial({
      map: faceTex,
      emissiveMap: faceTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.9,
      roughness: 0.14,
      metalness: 0.1,
    })
  );

  // Tiny chest indicator lights
  const ledCyanMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.4,
      roughness: 0.2,
    })
  );
  const ledAmberMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xf97316,
      emissive: 0xf97316,
      emissiveIntensity: 1.4,
      roughness: 0.2,
    })
  );

  // Root sits at y = 0 (exact bottom of boots)
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  bodyGroup.position.y = 0.62; // hip center height above floor/table
  root.add(bodyGroup);

  // ================= TORSO =================
  const torsoGeo = track(new RoundedBoxGeometry(0.92, 0.86, 0.68, 4, 0.17));
  const torso = new THREE.Mesh(torsoGeo, bodyMat);
  torso.position.y = 0.48;
  torso.castShadow = true;
  torso.receiveShadow = true;
  bodyGroup.add(torso);

  // Lower pelvis / waist dark ring
  const waistGeo = track(new THREE.CylinderGeometry(0.32, 0.36, 0.16, 20));
  const waist = new THREE.Mesh(waistGeo, darkMat);
  waist.position.y = 0.04;
  bodyGroup.add(waist);

  // Chest detail slot & micro LEDs (matching ChainGPT chest panel)
  const chestSlotGeo = track(new RoundedBoxGeometry(0.46, 0.14, 0.06, 2, 0.03));
  const chestSlot = new THREE.Mesh(chestSlotGeo, trimMat);
  chestSlot.position.set(0, 0.56, 0.33);
  bodyGroup.add(chestSlot);

  const chestVentGeo = track(new RoundedBoxGeometry(0.18, 0.05, 0.06, 2, 0.015));
  const chestVent = new THREE.Mesh(chestVentGeo, darkMat);
  chestVent.position.set(0.08, 0.56, 0.345);
  bodyGroup.add(chestVent);

  const ledGeo = track(new THREE.SphereGeometry(0.032, 12, 12));
  const led1 = new THREE.Mesh(ledGeo, ledCyanMat);
  led1.position.set(-0.14, 0.56, 0.36);
  bodyGroup.add(led1);

  const led2 = new THREE.Mesh(ledGeo, ledAmberMat);
  led2.position.set(-0.06, 0.56, 0.36);
  bodyGroup.add(led2);

  // Subtle lower torso vent pill
  const tummyGeo = track(new RoundedBoxGeometry(0.14, 0.22, 0.06, 2, 0.04));
  const tummy = new THREE.Mesh(tummyGeo, darkMat);
  tummy.position.set(0, 0.31, 0.33);
  bodyGroup.add(tummy);

  // ================= NECK & HEAD =================
  const neckGeo = track(new THREE.CylinderGeometry(0.17, 0.2, 0.22, 20));
  const neck = new THREE.Mesh(neckGeo, darkMat);
  neck.position.y = 0.96;
  bodyGroup.add(neck);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.05, 0);
  bodyGroup.add(headGroup);

  // Oversized rounded monitor head shell
  const headGeo = track(new RoundedBoxGeometry(1.48, 1.24, 1.12, 5, 0.25));
  const headMesh = new THREE.Mesh(headGeo, bodyMat);
  headMesh.position.y = 0.62;
  headMesh.castShadow = true;
  headMesh.receiveShadow = true;
  headGroup.add(headMesh);

  // Front iridescent rainbow bezel frame (4 sleek rounded edges framing the OLED screen)
  const bezelOuterW = 1.22;
  const bezelOuterH = 0.98;
  const bezelThick = 0.1;
  const bezelDepth = 0.12;
  const bezelZ = 0.535;
  const bezelY = 0.62;

  const hBarGeo = track(
    new RoundedBoxGeometry(bezelOuterW, bezelThick, bezelDepth, 3, 0.035)
  );
  const vBarGeo = track(
    new RoundedBoxGeometry(bezelThick, bezelOuterH, bezelDepth, 3, 0.035)
  );

  const topBar = new THREE.Mesh(hBarGeo, bezelMat);
  topBar.position.set(0, bezelY + bezelOuterH * 0.5 - bezelThick * 0.5, bezelZ);
  headGroup.add(topBar);

  const bottomBar = new THREE.Mesh(hBarGeo, bezelMat);
  bottomBar.position.set(0, bezelY - bezelOuterH * 0.5 + bezelThick * 0.5, bezelZ);
  headGroup.add(bottomBar);

  const leftBar = new THREE.Mesh(vBarGeo, bezelMat);
  leftBar.position.set(-bezelOuterW * 0.5 + bezelThick * 0.5, bezelY, bezelZ);
  headGroup.add(leftBar);

  const rightBar = new THREE.Mesh(vBarGeo, bezelMat);
  rightBar.position.set(bezelOuterW * 0.5 - bezelThick * 0.5, bezelY, bezelZ);
  headGroup.add(rightBar);

  // Dark inner visor frame behind bezel
  const visorBackGeo = track(new RoundedBoxGeometry(1.08, 0.84, 0.08, 3, 0.08));
  const visorBack = new THREE.Mesh(visorBackGeo, darkMat);
  visorBack.position.set(0, bezelY, 0.52);
  headGroup.add(visorBack);

  // OLED Screen face plane
  const screenGeo = track(new THREE.PlaneGeometry(0.98, 0.76));
  const screenMesh = new THREE.Mesh(screenGeo, screenMat);
  screenMesh.position.set(0, bezelY, 0.568);
  headGroup.add(screenMesh);

  // Studio Headphones (Left & Right ear cups + top headband arch)
  const earCupGeo = track(new RoundedBoxGeometry(0.2, 0.52, 0.44, 3, 0.08));
  const earRingGeo = track(new THREE.CylinderGeometry(0.16, 0.16, 0.24, 20));
  earRingGeo.rotateZ(Math.PI / 2);

  const leftEar = new THREE.Mesh(earCupGeo, darkMat);
  leftEar.position.set(-0.78, 0.62, -0.02);
  headGroup.add(leftEar);

  const leftEarCap = new THREE.Mesh(earRingGeo, trimMat);
  leftEarCap.position.set(-0.82, 0.62, -0.02);
  headGroup.add(leftEarCap);

  const rightEar = new THREE.Mesh(earCupGeo, darkMat);
  rightEar.position.set(0.78, 0.62, -0.02);
  headGroup.add(rightEar);

  const rightEarCap = new THREE.Mesh(earRingGeo, trimMat);
  rightEarCap.position.set(0.82, 0.62, -0.02);
  headGroup.add(rightEarCap);

  // Overhead headphone arch
  const bandGeo = track(
    new THREE.TorusGeometry(0.82, 0.06, 12, 32, Math.PI)
  );
  const band = new THREE.Mesh(bandGeo, darkMat);
  band.position.set(0, 0.62, -0.04);
  headGroup.add(band);

  // ================= ARMS =================
  const shoulderGeo = track(new THREE.SphereGeometry(0.14, 16, 16));
  const upperArmGeo = track(new THREE.CapsuleGeometry(0.115, 0.24, 8, 16));
  const forearmGeo = track(new THREE.CapsuleGeometry(0.105, 0.22, 8, 16));
  const handGeo = track(new THREE.SphereGeometry(0.125, 16, 16));
  const elbowGeo = track(new THREE.SphereGeometry(0.105, 14, 14));

  // Left arm
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.58, 0.76, 0);
  bodyGroup.add(leftArmPivot);

  const leftShoulder = new THREE.Mesh(shoulderGeo, darkMat);
  leftArmPivot.add(leftShoulder);

  const leftUpper = new THREE.Mesh(upperArmGeo, bodyMat);
  leftUpper.position.set(-0.06, -0.22, 0);
  leftUpper.rotation.z = -0.14;
  leftUpper.castShadow = true;
  leftArmPivot.add(leftUpper);

  const leftElbow = new THREE.Mesh(elbowGeo, darkMat);
  leftElbow.position.set(-0.1, -0.44, 0.03);
  leftArmPivot.add(leftElbow);

  const leftFore = new THREE.Mesh(forearmGeo, bodyMat);
  leftFore.position.set(-0.12, -0.62, 0.08);
  leftFore.rotation.x = -0.18;
  leftFore.castShadow = true;
  leftArmPivot.add(leftFore);

  const leftHand = new THREE.Mesh(handGeo, darkMat);
  leftHand.position.set(-0.12, -0.8, 0.12);
  leftArmPivot.add(leftHand);

  // Right arm (with explicit forearm pivot for expressive screen-tap reach & waving!)
  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.58, 0.76, 0);
  bodyGroup.add(rightArmPivot);

  const rightShoulder = new THREE.Mesh(shoulderGeo, darkMat);
  rightArmPivot.add(rightShoulder);

  const rightUpper = new THREE.Mesh(upperArmGeo, bodyMat);
  rightUpper.position.set(0.06, -0.22, 0);
  rightUpper.rotation.z = 0.14;
  rightUpper.castShadow = true;
  rightArmPivot.add(rightUpper);

  const rightForearmPivot = new THREE.Group();
  rightForearmPivot.position.set(0.1, -0.44, 0.02);
  rightArmPivot.add(rightForearmPivot);

  const rightElbow = new THREE.Mesh(elbowGeo, darkMat);
  rightForearmPivot.add(rightElbow);

  const rightFore = new THREE.Mesh(forearmGeo, bodyMat);
  rightFore.position.set(0.02, -0.18, 0.05);
  rightFore.rotation.x = -0.16;
  rightFore.castShadow = true;
  rightForearmPivot.add(rightFore);

  const rightHand = new THREE.Mesh(handGeo, darkMat);
  rightHand.position.set(0.02, -0.36, 0.09);
  rightForearmPivot.add(rightHand);

  // ================= LEGS & BOOTS =================
  const hipGeo = track(new THREE.SphereGeometry(0.12, 14, 14));
  const legGeo = track(new THREE.CapsuleGeometry(0.12, 0.24, 8, 16));
  const bootGeo = track(new RoundedBoxGeometry(0.28, 0.17, 0.4, 3, 0.07));
  const soleGeo = track(new RoundedBoxGeometry(0.29, 0.05, 0.42, 2, 0.02));

  const buildLeg = (side: -1 | 1) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.24, -0.02, 0);
    bodyGroup.add(pivot);

    const hip = new THREE.Mesh(hipGeo, darkMat);
    pivot.add(hip);

    const leg = new THREE.Mesh(legGeo, bodyMat);
    leg.position.set(0, -0.26, 0);
    leg.castShadow = true;
    pivot.add(leg);

    const boot = new THREE.Mesh(bootGeo, bodyMat);
    boot.position.set(0, -0.5, 0.05);
    boot.castShadow = true;
    pivot.add(boot);

    const sole = new THREE.Mesh(soleGeo, darkMat);
    sole.position.set(0, -0.575, 0.05);
    pivot.add(sole);

    return pivot;
  };

  const leftLegPivot = buildLeg(-1);
  const rightLegPivot = buildLeg(1);

  // Track last drawn face parameters to avoid redundant redraws
  let lastFaceKey = "";

  const updateFace = (
    mode: RobotFaceMode,
    lookX: number,
    lookY: number,
    blink: number
  ) => {
    const key = `${mode}|${lookX.toFixed(2)}|${lookY.toFixed(2)}|${blink.toFixed(2)}`;
    if (key === lastFaceKey) return;
    lastFaceKey = key;
    drawRobotFace(faceCtx, mode, lookX, lookY, blink);
    faceTex.needsUpdate = true;
  };

  const dispose = () => {
    disposables.forEach((d) => d.dispose());
  };

  return {
    root,
    bodyGroup,
    headGroup,
    leftArmPivot,
    rightArmPivot,
    rightForearmPivot,
    leftLegPivot,
    rightLegPivot,
    updateFace,
    dispose,
  };
}
