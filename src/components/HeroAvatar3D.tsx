import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  createDeskMatTexture,
  createFabricBumpTexture,
  createFloorGlowTexture,
  createHoloCardTexture,
  createLaptopLidTexture,
  createLaptopScreenTexture,
  createSleeveStripeTexture,
  createSubtleStubbleTexture,
  createTurtleneckTexture,
} from "./avatarTextures";
import "./styles/HeroAvatar3D.css";

interface HeroAvatar3DProps {
  className?: string;
}

/**
 * Custom procedural 3D studio avatar sculpted to match Pavan Boga's look:
 * thick textured dark wavy hair with soft fringe, warm medium-golden skin tone,
 * straight-arched eyebrows, calm almond dark eyes (no glasses), neat mustache &
 * subtle trimmed chin/jaw stubble, and black ribbed turtleneck with orange & white stripes.
 */
const HeroAvatar3D = ({ className = "" }: HeroAvatar3DProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = false;
    renderer.domElement.className = "avatar-canvas";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const width = container.clientWidth || 490;
    const height = container.clientHeight || 520;
    renderer.setSize(width, height, false);

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 45);
    camera.position.set(0, 0.3, width < 380 ? 7.15 : 6.95);
    camera.lookAt(0, -0.02, 0);

    // Track disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };
    const trackTex = <T extends THREE.Texture>(t: T): T => {
      textures.push(t);
      return t;
    };

    // --- Procedural Canvas Textures ---
    const fabricBump = trackTex(createFabricBumpTexture());
    const turtleneckTex = trackTex(createTurtleneckTexture());
    const sleeveTex = trackTex(createSleeveStripeTexture());
    const stubbleTex = trackTex(createSubtleStubbleTexture());
    const lidTex = trackTex(createLaptopLidTexture());
    const screenTex = trackTex(createLaptopScreenTexture());
    const deskMatTex = trackTex(createDeskMatTexture());
    const floorGlowTex = trackTex(createFloorGlowTexture());
    const holoLeftTex = trackTex(createHoloCardTexture("</>", "REACT · NEXT", "#34d399"));
    const holoRightTex = trackTex(createHoloCardTexture("AI / RAG", "FASTAPI · LLM", "#e8cb83"));

    // --- Realistic Stylized Materials matched to Pavan's photo ---
    const matSkin = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xd49d78,
        roughness: 0.5,
        metalness: 0.02,
      })
    );
    const matSkinWarm = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xb7805c,
        roughness: 0.58,
        metalness: 0.02,
      })
    );
    const matEarInner = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x9b6446,
        roughness: 0.72,
      })
    );
    const matHair = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x151518,
        roughness: 0.68,
        metalness: 0.07,
        bumpMap: fabricBump,
        bumpScale: 0.014,
      })
    );
    const matHairSoft = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x1f1f24,
        roughness: 0.64,
        metalness: 0.08,
        bumpMap: fabricBump,
        bumpScale: 0.012,
      })
    );
    const matFacialHair = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x1f1a18,
        roughness: 0.78,
        metalness: 0.03,
      })
    );
    const matStubble = trackMat(
      new THREE.MeshStandardMaterial({
        map: stubbleTex,
        transparent: true,
        opacity: 0.42,
        roughness: 0.9,
        depthWrite: false,
      })
    );
    const matIris = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x2c1b12,
        roughness: 0.16,
        metalness: 0.04,
      })
    );
    const matPupil = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x09090b,
        roughness: 0.08,
        metalness: 0.1,
      })
    );
    const matGlint = trackMat(
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    const matSclera = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xf7f3ee,
        roughness: 0.22,
      })
    );
    const matEyelid = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xb07855,
        roughness: 0.62,
      })
    );
    const matSweater = trackMat(
      new THREE.MeshStandardMaterial({
        map: turtleneckTex,
        roughness: 0.88,
        metalness: 0.03,
        bumpMap: fabricBump,
        bumpScale: 0.022,
      })
    );
    const matSleeve = trackMat(
      new THREE.MeshStandardMaterial({
        map: sleeveTex,
        roughness: 0.88,
        metalness: 0.03,
        bumpMap: fabricBump,
        bumpScale: 0.022,
      })
    );
    const matCollar = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x16171b,
        roughness: 0.9,
        metalness: 0.04,
        bumpMap: fabricBump,
        bumpScale: 0.03,
      })
    );
    const matGold = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xdfb966,
        roughness: 0.22,
        metalness: 0.88,
      })
    );
    const matEmeraldGlow = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x34d399,
        emissive: 0x10b981,
        emissiveIntensity: 1.05,
        roughness: 0.22,
        metalness: 0.15,
      })
    );
    const matObsidian = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x131a17,
        roughness: 0.34,
        metalness: 0.68,
      })
    );
    const matDesk = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0e1612,
        roughness: 0.38,
        metalness: 0.4,
      })
    );
    const matDeskMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: deskMatTex,
        roughness: 0.86,
        metalness: 0.04,
      })
    );
    const matLaptopBody = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x1d2623,
        roughness: 0.26,
        metalness: 0.84,
      })
    );
    const matLaptopLid = trackMat(
      new THREE.MeshStandardMaterial({
        map: lidTex,
        roughness: 0.28,
        metalness: 0.62,
      })
    );
    const matLaptopScreen = trackMat(
      new THREE.MeshBasicMaterial({ map: screenTex })
    );
    const matKey = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x121816,
        emissive: 0x10b981,
        emissiveIntensity: 0.16,
        roughness: 0.42,
        metalness: 0.2,
      })
    );
    const matPlantPot = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x202824,
        roughness: 0.56,
        metalness: 0.18,
      })
    );
    const matLeaf = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x1d8a64,
        roughness: 0.52,
        metalness: 0.04,
      })
    );
    const matLeafLight = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x2da87b,
        roughness: 0.48,
        metalness: 0.04,
      })
    );
    const matMug = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x123e30,
        roughness: 0.24,
        metalness: 0.12,
      })
    );
    const matCoffee = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x2b170e,
        roughness: 0.15,
        metalness: 0.1,
      })
    );
    const matChairMesh = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x141c19,
        roughness: 0.78,
        metalness: 0.2,
        bumpMap: fabricBump,
        bumpScale: 0.015,
      })
    );
    const matLipUpper = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x9b6452,
        roughness: 0.65,
      })
    );
    const matLipLower = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xb27360,
        roughness: 0.58,
      })
    );

    // --- Studio 4-Point Lighting ---
    scene.add(new THREE.HemisphereLight(0xdff4ea, 0x0c1914, 1.05));

    const keyLight = new THREE.DirectionalLight(0xffe2b3, 2.3);
    keyLight.position.set(3.2, 4.0, 3.8);
    scene.add(keyLight);

    const rimLeft = new THREE.DirectionalLight(0x2ee6a6, 2.7);
    rimLeft.position.set(-4.0, 2.5, -2.4);
    scene.add(rimLeft);

    const rimRight = new THREE.DirectionalLight(0xebd08c, 1.45);
    rimRight.position.set(3.5, 2.0, -2.8);
    scene.add(rimRight);

    const fillLight = new THREE.DirectionalLight(0xf8efe4, 0.78);
    fillLight.position.set(-1.3, 0.6, 3.9);
    scene.add(fillLight);

    const screenBounce = new THREE.PointLight(0x34d399, 0.78, 3.3, 1.9);
    screenBounce.position.set(0, -0.34, 0.55);
    scene.add(screenBounce);

    // --- Root Stage Group ---
    const stageGroup = new THREE.Group();
    stageGroup.position.y = 0.24;
    scene.add(stageGroup);

    // --- Grounded Pedestal Base + Radial Studio Glow ---
    const floorGlow = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(3.4, 3.4)),
      trackMat(
        new THREE.MeshBasicMaterial({
          map: floorGlowTex,
          transparent: true,
          depthWrite: false,
        })
      )
    );
    floorGlow.rotation.x = -Math.PI / 2;
    floorGlow.position.set(0, -1.56, -0.02);
    stageGroup.add(floorGlow);

    const pedestal = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(1.36, 1.46, 0.14, 56)),
      matObsidian
    );
    pedestal.position.set(0, -1.48, -0.04);
    stageGroup.add(pedestal);

    const pedestalTop = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(1.32, 1.32, 0.025, 56)),
      matDesk
    );
    pedestalTop.position.set(0, -1.4, -0.04);
    stageGroup.add(pedestalTop);

    const pedestalRim = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.36, 0.017, 14, 72)),
      matGold
    );
    pedestalRim.rotation.x = Math.PI / 2;
    pedestalRim.position.set(0, -1.41, -0.04);
    stageGroup.add(pedestalRim);

    const pedestalGlowRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.26, 0.012, 10, 72)),
      matEmeraldGlow
    );
    pedestalGlowRing.rotation.x = Math.PI / 2;
    pedestalGlowRing.position.set(0, -1.54, -0.04);
    stageGroup.add(pedestalGlowRing);

    // --- Curved Studio Chair Backrest ---
    const chairGroup = new THREE.Group();
    chairGroup.position.set(0, -0.42, -0.62);
    stageGroup.add(chairGroup);

    const chairBack = new THREE.Mesh(
      trackGeo(new THREE.CapsuleGeometry(0.58, 0.65, 14, 24)),
      matChairMesh
    );
    chairBack.scale.set(1.06, 1.0, 0.22);
    chairBack.position.set(0, 0.12, 0);
    chairGroup.add(chairBack);

    const chairFrame = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.62, 0.022, 10, 48, Math.PI * 1.18)),
      matGold
    );
    chairFrame.scale.set(1.0, 1.38, 1);
    chairFrame.rotation.z = -Math.PI * 0.09;
    chairFrame.position.set(0, 0.08, 0.04);
    chairGroup.add(chairFrame);

    // --- Character Group ---
    const avatarGroup = new THREE.Group();
    avatarGroup.position.set(0, -0.04, -0.18);
    stageGroup.add(avatarGroup);

    // Torso (slim athletic build in Pavan's black/orange/white striped turtleneck!)
    const torso = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.54, 0.56, 1.18, 40)),
      matSweater
    );
    torso.scale.set(1.08, 1.0, 0.68);
    torso.position.set(0, -0.58, 0);
    torso.rotation.y = -Math.PI / 2;
    avatarGroup.add(torso);

    // Rounded shoulders cap matching black upper knit
    const shoulderBar = new THREE.Mesh(
      trackGeo(new THREE.CapsuleGeometry(0.24, 0.86, 14, 24)),
      matCollar
    );
    shoulderBar.rotation.z = Math.PI / 2;
    shoulderBar.scale.set(1.0, 1.0, 1.38);
    shoulderBar.position.set(0, -0.04, 0.0);
    avatarGroup.add(shoulderBar);

    // Lower torso seamlessly blending behind desk
    const waist = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.53, 0.58, 0.44, 36)),
      matCollar
    );
    waist.scale.set(1.06, 1, 0.72);
    waist.position.set(0, -1.24, 0);
    avatarGroup.add(waist);

    // Ribbed high mock/turtleneck collar wrapping snugly around neck
    const collarBase = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.23, 0.275, 0.22, 32)),
      matCollar
    );
    collarBase.position.set(0, 0.16, 0.01);
    avatarGroup.add(collarBase);

    const collarFold = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.225, 0.068, 16, 36)),
      matCollar
    );
    collarFold.rotation.x = Math.PI / 2;
    collarFold.position.set(0, 0.22, 0.01);
    avatarGroup.add(collarFold);

    // Subtle knit collar ridges
    [0.14, 0.19, 0.24].forEach((ry) => {
      const ridge = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(0.248, 0.008, 8, 36)),
        trackMat(new THREE.MeshStandardMaterial({ color: 0x0c0d10, roughness: 0.95 }))
      );
      ridge.rotation.x = Math.PI / 2;
      ridge.position.set(0, ry, 0.01);
      avatarGroup.add(ridge);
    });

    // Shoulders, Striped Sleeves, Smartwatch & Hands
    [-1, 1].forEach((dir) => {
      const upperArm = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.165, 0.145, 0.72, 24)),
        matSleeve
      );
      upperArm.position.set(dir * 0.62, -0.39, 0.08);
      upperArm.rotation.z = dir * 0.22;
      upperArm.rotation.x = -0.34;
      avatarGroup.add(upperArm);

      const elbow = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.145, 16, 14)),
        matCollar
      );
      elbow.position.set(dir * 0.54, -0.68, 0.22);
      avatarGroup.add(elbow);

      const foreArm = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.132, 0.118, 0.56, 22)),
        matSleeve
      );
      foreArm.position.set(dir * 0.43, -0.73, 0.48);
      foreArm.rotation.x = 1.36;
      foreArm.rotation.z = dir * -0.44;
      avatarGroup.add(foreArm);

      // Smartwatch on left wrist
      if (dir === -1) {
        const band = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.084, 0.017, 10, 20)),
          matObsidian
        );
        band.position.set(dir * 0.31, -0.735, 0.72);
        band.rotation.y = 0.4;
        avatarGroup.add(band);

        const watchFace = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(0.064, 0.02, 0.07)),
          matGold
        );
        watchFace.position.set(dir * 0.31, -0.65, 0.725);
        avatarGroup.add(watchFace);
      }

      // Smooth hands resting near laptop
      const palm = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.112, 18, 16)),
        matSkin
      );
      palm.scale.set(1.04, 0.6, 1.24);
      palm.position.set(dir * 0.25, -0.735, 0.74);
      avatarGroup.add(palm);

      [-0.038, 0, 0.038].forEach((fx) => {
        const finger = new THREE.Mesh(
          trackGeo(new THREE.CapsuleGeometry(0.019, 0.058, 6, 8)),
          matSkin
        );
        finger.rotation.x = Math.PI / 2;
        finger.position.set(dir * 0.25 + fx, -0.742, 0.845);
        avatarGroup.add(finger);
      });
    });

    // --- Head Pivot Group (sculpted slim jawline matching Pavan's photo!) ---
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0.28, 0.02);
    avatarGroup.add(headPivot);

    // Neck
    const neck = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.155, 0.178, 0.3, 28)),
      matSkinWarm
    );
    neck.position.set(0, 0.0, 0);
    headPivot.add(neck);

    // Head base (slim oval face matching photo proportions)
    const head = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.515, 44, 38)),
      matSkin
    );
    head.scale.set(0.88, 1.04, 0.94);
    head.position.set(0, 0.54, 0.03);
    headPivot.add(head);

    // Sculpted slightly tapered jaw / chin for Pavan's defined jawline
    const chin = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.26, 28, 22)),
      matSkin
    );
    chin.scale.set(1.04, 0.84, 0.9);
    chin.position.set(0, 0.2, 0.13);
    headPivot.add(chin);

    // Subtle trimmed chin & jawline stubble overlay (matches photo!)
    const stubbleShell = new THREE.Mesh(
      trackGeo(
        new THREE.SphereGeometry(0.267, 28, 20, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.52)
      ),
      matStubble
    );
    stubbleShell.scale.set(1.05, 0.85, 0.93);
    stubbleShell.position.set(0, 0.195, 0.135);
    headPivot.add(stubbleShell);

    // Subtle neat short chin beard tuft right along lower chin
    const chinBeard = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.145, 0.022, 10, 24, Math.PI * 0.68)),
      matStubble
    );
    chinBeard.rotation.z = Math.PI * 1.16;
    chinBeard.rotation.x = 0.25;
    chinBeard.position.set(0, 0.23, 0.34);
    headPivot.add(chinBeard);

    // Ears with inner hollow (slightly prominent as in photo, very natural!)
    [-1, 1].forEach((dir) => {
      const ear = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.122, 18, 16)),
        matSkinWarm
      );
      ear.scale.set(0.48, 0.98, 0.8);
      ear.position.set(dir * 0.455, 0.51, -0.01);
      ear.rotation.z = dir * -0.14;
      headPivot.add(ear);

      const inner = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.064, 14, 12)),
        matEarInner
      );
      inner.scale.set(0.32, 0.78, 0.56);
      inner.position.set(dir * 0.478, 0.505, 0.024);
      headPivot.add(inner);
    });

    // --- Thick Textured Wavy Black Hair with Soft Swept Fringe (matches photo!) ---
    const hairGroup = new THREE.Group();
    hairGroup.position.set(0, 0.57, 0.01);
    headPivot.add(hairGroup);

    // Upper skull volume
    const hairCrown = new THREE.Mesh(
      trackGeo(
        new THREE.SphereGeometry(0.535, 40, 30, 0, Math.PI * 2, 0, Math.PI * 0.46)
      ),
      matHair
    );
    hairCrown.scale.set(0.95, 1.04, 1.02);
    hairCrown.position.set(0, 0.09, -0.03);
    hairCrown.rotation.x = -0.22;
    hairGroup.add(hairCrown);

    // Back & nape hair fullness
    const hairBack = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.495, 32, 24)),
      matHair
    );
    hairBack.scale.set(0.92, 0.92, 0.82);
    hairBack.position.set(0, -0.01, -0.16);
    hairGroup.add(hairBack);

    // Rich messy-neat wavy textured curls & soft forward fringe sweeping forehead!
    const wavyLocks = [
      // Top voluminous wavy mass
      { pos: [-0.16, 0.47, 0.14], scale: [1.35, 0.68, 1.05], rot: [-0.1, 0.15, 0.14], mat: matHair },
      { pos: [0.1, 0.5, 0.13], scale: [1.4, 0.72, 1.02], rot: [-0.12, -0.15, -0.16], mat: matHairSoft },
      { pos: [-0.02, 0.52, -0.04], scale: [1.65, 0.72, 1.15], rot: [0.08, 0, -0.04], mat: matHair },
      // Soft sweeping wavy fringe hovering naturally over upper forehead
      { pos: [-0.26, 0.34, 0.33], scale: [0.92, 0.52, 0.78], rot: [0.22, 0.32, 0.25], mat: matHairSoft },
      { pos: [-0.08, 0.37, 0.38], scale: [1.02, 0.5, 0.74], rot: [0.26, 0.12, -0.18], mat: matHair },
      { pos: [0.14, 0.36, 0.36], scale: [0.98, 0.52, 0.76], rot: [0.24, -0.18, -0.26], mat: matHairSoft },
      { pos: [0.3, 0.32, 0.28], scale: [0.85, 0.48, 0.74], rot: [0.18, -0.32, -0.3], mat: matHair },
      // Full textured side puff (matches Pavan's fluffy side volume!)
      { pos: [-0.38, 0.31, 0.08], scale: [0.76, 0.68, 0.96], rot: [0, 0.1, 0.24], mat: matHairSoft },
      { pos: [0.38, 0.31, 0.08], scale: [0.76, 0.68, 0.96], rot: [0, -0.1, -0.24], mat: matHair },
    ];
    wavyLocks.forEach((w) => {
      const m = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.22, 24, 18)), w.mat);
      m.position.set(w.pos[0], w.pos[1], w.pos[2]);
      m.scale.set(w.scale[0], w.scale[1], w.scale[2]);
      m.rotation.set(w.rot[0], w.rot[1], w.rot[2]);
      hairGroup.add(m);
    });

    // Tapered natural sideburns
    [-1, 1].forEach((dir) => {
      const side = new THREE.Mesh(
        trackGeo(new THREE.CapsuleGeometry(0.068, 0.23, 8, 14)),
        matHair
      );
      side.position.set(dir * 0.415, 0.09, 0.01);
      side.rotation.z = dir * 0.06;
      hairGroup.add(side);
    });

    // --- Calm, Focused Almond-Shaped Eyes (NO glasses — true likeness!) ---
    const leftEyeGroup = new THREE.Group();
    const rightEyeGroup = new THREE.Group();
    const eyeTargets: THREE.Group[] = [];
    leftEyeGroup.position.set(-0.165, 0.545, 0.455);
    rightEyeGroup.position.set(0.165, 0.545, 0.455);
    headPivot.add(leftEyeGroup, rightEyeGroup);

    [leftEyeGroup, rightEyeGroup].forEach((eg, idx) => {
      // Slightly almond/focused proportions matching Pavan's calm expression
      const sclera = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.068, 22, 18)),
        matSclera
      );
      sclera.scale.set(1.24, 0.72, 0.55);
      eg.add(sclera);

      const pupilGroup = new THREE.Group();
      pupilGroup.position.set(0, 0, 0.028);
      eg.add(pupilGroup);
      eyeTargets.push(pupilGroup);

      const iris = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.044, 18, 16)),
        matIris
      );
      iris.scale.set(1.0, 0.96, 0.45);
      pupilGroup.add(iris);

      const pupil = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.028, 14, 14)),
        matPupil
      );
      pupil.scale.set(1.0, 0.96, 0.45);
      pupil.position.set(0, 0, 0.014);
      pupilGroup.add(pupil);

      const glintBig = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.012, 10, 10)),
        matGlint
      );
      glintBig.position.set(0.015, 0.015, 0.028);
      pupilGroup.add(glintBig);

      // Subtle upper eyelid crease + dark lash line (adds tons of likeness!)
      const lashLine = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(0.084, 0.0085, 8, 24, Math.PI * 0.78)),
        matHair
      );
      lashLine.scale.set(1.06, 0.58, 1);
      lashLine.rotation.z = Math.PI * 0.11 + (idx === 0 ? 0.04 : -0.04);
      lashLine.position.set(0, 0.008, 0.026);
      eg.add(lashLine);

      const lidCrease = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(0.086, 0.006, 8, 20, Math.PI * 0.68)),
        matEyelid
      );
      lidCrease.scale.set(1.08, 0.56, 1);
      lidCrease.rotation.z = Math.PI * 0.16;
      lidCrease.position.set(0, 0.036, 0.018);
      eg.add(lidCrease);
    });

    // Sharp, straight-with-slight-arch dark eyebrows (very distinctive in photo!)
    [-0.17, 0.17].forEach((xPos, i) => {
      const brow = new THREE.Mesh(
        trackGeo(new THREE.CapsuleGeometry(0.02, 0.132, 8, 14)),
        matHair
      );
      brow.rotation.z = Math.PI / 2 + (i === 0 ? 0.06 : -0.06);
      brow.position.set(xPos, 0.655, 0.468);
      headPivot.add(brow);
    });

    // Natural sculpted nose (bridge + subtle rounded tip matching photo)
    const noseBridge = new THREE.Mesh(
      trackGeo(new THREE.CapsuleGeometry(0.032, 0.1, 10, 14)),
      matSkin
    );
    noseBridge.position.set(0, 0.49, 0.495);
    noseBridge.rotation.x = 0.24;
    headPivot.add(noseBridge);

    const noseTip = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.048, 16, 14)),
      matSkinWarm
    );
    noseTip.scale.set(1.22, 0.82, 0.96);
    noseTip.position.set(0, 0.43, 0.515);
    headPivot.add(noseTip);

    // --- Neat Thin Mustache (signature match to photo!) ---
    [-1, 1].forEach((dir) => {
      const stacheSide = new THREE.Mesh(
        trackGeo(new THREE.CapsuleGeometry(0.014, 0.072, 8, 12)),
        matFacialHair
      );
      stacheSide.rotation.z = Math.PI / 2 + dir * -0.17;
      stacheSide.position.set(dir * 0.056, 0.362, 0.492);
      headPivot.add(stacheSide);
    });

    // --- Calm, Subtle Confident Closed Smile ---
    const upperLip = new THREE.Mesh(
      trackGeo(new THREE.CapsuleGeometry(0.014, 0.088, 8, 12)),
      matLipUpper
    );
    upperLip.rotation.z = Math.PI / 2;
    upperLip.position.set(0, 0.33, 0.492);
    headPivot.add(upperLip);

    const lowerLip = new THREE.Mesh(
      trackGeo(new THREE.CapsuleGeometry(0.016, 0.072, 8, 12)),
      matLipLower
    );
    lowerLip.rotation.z = Math.PI / 2;
    lowerLip.position.set(0, 0.308, 0.49);
    headPivot.add(lowerLip);

    // Faint subtle soul patch beneath lower lip
    const soulPatch = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.022, 10, 8)),
      matStubble
    );
    soulPatch.scale.set(1.2, 0.8, 0.45);
    soulPatch.position.set(0, 0.275, 0.478);
    headPivot.add(soulPatch);

    // --- Minimalist Studio Desk & Dotted Desk Mat ---
    const deskTop = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.58, 0.1, 1.08)),
      matDesk
    );
    deskTop.position.set(0, -0.84, 0.62);
    stageGroup.add(deskTop);

    const deskTrim = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.6, 0.02, 0.026)),
      matGold
    );
    deskTrim.position.set(0, -0.84, 1.16);
    stageGroup.add(deskTrim);

    const deskLed = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.2, 0.012, 0.016)),
      matEmeraldGlow
    );
    deskLed.position.set(0, -0.895, 1.12);
    stageGroup.add(deskLed);

    const deskMat = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.78, 0.014, 0.84)),
      matDeskMat
    );
    deskMat.position.set(0, -0.785, 0.64);
    stageGroup.add(deskMat);

    // --- Detailed Studio Laptop with Backlit Keys & PB Emblem Lid ---
    const laptopGroup = new THREE.Group();
    laptopGroup.position.set(0, -0.76, 0.62);
    stageGroup.add(laptopGroup);

    const lpBase = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.12, 0.036, 0.72)),
      matLaptopBody
    );
    laptopGroup.add(lpBase);

    const hinge = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.02, 0.02, 0.96, 16)),
      matObsidian
    );
    hinge.rotation.z = Math.PI / 2;
    hinge.position.set(0, 0.02, 0.34);
    laptopGroup.add(hinge);

    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 10; col++) {
        const key = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(0.072, 0.01, 0.062)),
          matKey
        );
        key.position.set(-0.36 + col * 0.08, 0.021, 0.14 - row * 0.082);
        laptopGroup.add(key);
      }
    }

    const trackpad = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.28, 0.008, 0.16)),
      matObsidian
    );
    trackpad.position.set(0, 0.02, -0.22);
    laptopGroup.add(trackpad);

    const lpLidGroup = new THREE.Group();
    lpLidGroup.position.set(0, 0.024, 0.34);
    lpLidGroup.rotation.x = -0.3;
    laptopGroup.add(lpLidGroup);

    const lpLid = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.12, 0.68, 0.028)),
      matLaptopBody
    );
    lpLid.position.set(0, 0.34, 0);
    lpLidGroup.add(lpLid);

    const lpLidBack = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.1, 0.66)),
      matLaptopLid
    );
    lpLidBack.position.set(0, 0.34, 0.016);
    lpLidGroup.add(lpLidBack);

    const lpScreen = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.02, 0.59)),
      matLaptopScreen
    );
    lpScreen.position.set(0, 0.34, -0.016);
    lpScreen.rotation.y = Math.PI;
    lpLidGroup.add(lpScreen);

    // --- Desk Prop 1: Artisan Coffee Mug + Animated Steam ---
    const mugGroup = new THREE.Group();
    mugGroup.position.set(0.96, -0.66, 0.72);
    stageGroup.add(mugGroup);

    mugGroup.add(
      new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.11, 0.098, 0.24, 24)), matMug)
    );
    const mugRim = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.108, 0.011, 10, 24)),
      matGold
    );
    mugRim.rotation.x = Math.PI / 2;
    mugRim.position.y = 0.12;
    mugGroup.add(mugRim);

    const coffeeTop = new THREE.Mesh(
      trackGeo(new THREE.CircleGeometry(0.096, 20)),
      matCoffee
    );
    coffeeTop.rotation.x = -Math.PI / 2;
    coffeeTop.position.y = 0.108;
    mugGroup.add(coffeeTop);

    const mugHandle = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.072, 0.016, 10, 20, Math.PI * 1.1)),
      matMug
    );
    mugHandle.rotation.z = -Math.PI * 0.55;
    mugHandle.position.set(0.11, 0.01, 0);
    mugGroup.add(mugHandle);

    const steamMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xeaf4ee,
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
      })
    );
    const steamPuffs: { mesh: THREE.Mesh; offset: number }[] = [];
    for (let s = 0; s < 3; s++) {
      const puff = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.032, 10, 10)),
        steamMat.clone()
      );
      trackMat(puff.material as THREE.Material);
      puff.position.set((s - 1) * 0.025, 0.18 + s * 0.1, 0);
      mugGroup.add(puff);
      steamPuffs.push({ mesh: puff, offset: s * 0.33 });
    }

    // --- Desk Prop 2: Mini Potted Studio Plant ---
    const plantGroup = new THREE.Group();
    plantGroup.position.set(-0.98, -0.68, 0.56);
    stageGroup.add(plantGroup);

    plantGroup.add(
      new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.135, 0.105, 0.22, 24)), matPlantPot)
    );
    const potBand = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.128, 0.011, 10, 24)),
      matGold
    );
    potBand.rotation.x = Math.PI / 2;
    potBand.position.y = 0.05;
    plantGroup.add(potBand);

    const soil = new THREE.Mesh(
      trackGeo(new THREE.CircleGeometry(0.12, 20)),
      matCoffee
    );
    soil.rotation.x = -Math.PI / 2;
    soil.position.y = 0.105;
    plantGroup.add(soil);

    [
      { ang: 0.2, tilt: 0.55, h: 0.24, mat: matLeaf },
      { ang: 1.5, tilt: 0.62, h: 0.21, mat: matLeafLight },
      { ang: 2.8, tilt: 0.52, h: 0.25, mat: matLeaf },
      { ang: 4.1, tilt: 0.66, h: 0.2, mat: matLeafLight },
      { ang: 5.3, tilt: 0.45, h: 0.28, mat: matLeafLight },
    ].forEach((l) => {
      const pivot = new THREE.Group();
      pivot.position.y = 0.11;
      pivot.rotation.y = l.ang;
      plantGroup.add(pivot);

      const leaf = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.088, 12, 10)), l.mat);
      leaf.scale.set(0.56, 1.35, 0.24);
      leaf.position.set(0.06, l.h * 0.52, 0);
      leaf.rotation.z = -l.tilt;
      pivot.add(leaf);
    });

    // --- Crisp Floating Holographic UI Cards (in front of orbit rings) ---
    const holoLeft = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(0.92, 0.53)),
      trackMat(
        new THREE.MeshBasicMaterial({
          map: holoLeftTex,
          transparent: true,
          side: THREE.DoubleSide,
        })
      )
    );
    holoLeft.position.set(-1.32, 0.36, 0.32);
    holoLeft.rotation.y = 0.28;
    stageGroup.add(holoLeft);

    const holoRight = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(0.92, 0.53)),
      trackMat(
        new THREE.MeshBasicMaterial({
          map: holoRightTex,
          transparent: true,
          side: THREE.DoubleSide,
        })
      )
    );
    holoRight.position.set(1.32, 0.64, 0.28);
    holoRight.rotation.y = -0.28;
    stageGroup.add(holoRight);

    // --- Ambient Orbit Rings (placed clearly behind cards & avatar) ---
    const orbitGroup = new THREE.Group();
    orbitGroup.position.set(0, 0.08, -0.92);
    stageGroup.add(orbitGroup);

    const orbit1 = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.62, 0.008, 8, 96)),
      trackMat(
        new THREE.MeshBasicMaterial({
          color: 0xd4af5f,
          transparent: true,
          opacity: 0.18,
        })
      )
    );
    orbit1.rotation.x = Math.PI / 2.28;
    orbit1.rotation.y = 0.2;
    orbitGroup.add(orbit1);

    const orbit2 = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.82, 0.007, 8, 96)),
      trackMat(
        new THREE.MeshBasicMaterial({
          color: 0x10b981,
          transparent: true,
          opacity: 0.15,
        })
      )
    );
    orbit2.rotation.x = Math.PI / 1.98;
    orbit2.rotation.y = -0.32;
    orbitGroup.add(orbit2);

    const particleCount = 46;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 1.65 + (i % 5) * 0.24;
      const angle = (i / particleCount) * Math.PI * 2;
      positions[i * 3] = Math.cos(angle) * r;
      positions[i * 3 + 1] = ((i * 41) % 100) / 36 - 1.25;
      positions[i * 3 + 2] = Math.sin(angle) * r * 0.65 - 0.55;
    }
    const particleGeo = trackGeo(new THREE.BufferGeometry());
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particleGeo,
      trackMat(
        new THREE.PointsMaterial({
          color: 0xe8cb83,
          size: 0.028,
          transparent: true,
          opacity: 0.4,
          sizeAttenuation: true,
        })
      )
    );
    stageGroup.add(particles);

    // --- Interactive Cursor Tracking & Drag-to-Rotate ---
    const targetLook = { x: 0, y: 0 };
    const currentLook = { x: 0, y: 0 };
    let isDragging = false;
    let dragStartX = 0;
    let dragRotY = 0;
    let dragCurrentRotY = 0;

    const onPointerMoveWindow = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetLook.x = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth) * 2 - 1));
      targetLook.y = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight) * 2 - 1));
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStartX = e.clientX;
      container.classList.add("is-dragging");
    };
    const onPointerMoveDrag = (e: PointerEvent) => {
      if (!isDragging) return;
      const delta = (e.clientX - dragStartX) / Math.max(container.clientWidth, 260);
      dragRotY = Math.max(-1.05, Math.min(1.05, delta * 1.55));
    };
    const onPointerUp = () => {
      isDragging = false;
      dragRotY = 0;
      container.classList.remove("is-dragging");
    };
    const onDoubleClick = () => {
      dragRotY = 0;
      dragCurrentRotY = 0;
    };

    window.addEventListener("pointermove", onPointerMoveWindow, { passive: true });
    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("dblclick", onDoubleClick);
    window.addEventListener("pointermove", onPointerMoveDrag, { passive: true });
    window.addEventListener("pointerup", onPointerUp);

    // --- ResizeObserver ---
    const resize = () => {
      const w = container.clientWidth || 490;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.position.z = w < 380 ? 7.15 : 6.95;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    // --- Visibility & Tab Pause ---
    let isVisible = true;
    let tabActive = !document.hidden;
    let rafId = 0;
    const clock = new THREE.Clock();

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const onVisChange = () => {
      tabActive = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisChange);

    let nextBlink = 2.9;

    const renderFrame = (elapsed: number) => {
      if (!reducedMotion) {
        avatarGroup.position.y = -0.04 + Math.sin(elapsed * 1.5) * 0.028;

        currentLook.x += (targetLook.x - currentLook.x) * 0.065;
        currentLook.y += (targetLook.y - currentLook.y) * 0.065;
        dragCurrentRotY += (dragRotY - dragCurrentRotY) * 0.085;

        headPivot.rotation.y = currentLook.x * 0.3;
        headPivot.rotation.x = currentLook.y * 0.14 + 0.02;
        headPivot.rotation.z = -currentLook.x * 0.045;

        eyeTargets.forEach((p) => {
          p.position.x = currentLook.x * 0.02;
          p.position.y = -currentLook.y * 0.012;
        });

        stageGroup.rotation.y =
          dragCurrentRotY + currentLook.x * 0.12 + Math.sin(elapsed * 0.48) * 0.035;

        holoLeft.position.y = 0.36 + Math.sin(elapsed * 1.35) * 0.06;
        holoRight.position.y = 0.64 + Math.sin(elapsed * 1.15 + 1.8) * 0.06;

        orbit1.rotation.z = elapsed * 0.16;
        orbit2.rotation.z = -elapsed * 0.12;
        particles.rotation.y = elapsed * 0.04;

        steamPuffs.forEach((s) => {
          const cycle = (elapsed * 0.42 + s.offset) % 1;
          s.mesh.position.y = 0.15 + cycle * 0.34;
          s.mesh.position.x = Math.sin(cycle * Math.PI * 2 + s.offset * 6) * 0.03;
          const sc = 0.65 + cycle * 0.9;
          s.mesh.scale.set(sc, sc, sc);
          (s.mesh.material as THREE.MeshBasicMaterial).opacity =
            Math.sin(cycle * Math.PI) * 0.24;
        });

        screenBounce.intensity = 0.78 + Math.sin(elapsed * 2.0) * 0.07;

        if (elapsed > nextBlink) {
          const dt = elapsed - nextBlink;
          const blinkAmount = dt < 0.17 ? Math.sin((dt / 0.17) * Math.PI) : 0;
          if (dt >= 0.17) {
            nextBlink = elapsed + 3.2 + Math.random() * 2.4;
          }
          const sy = Math.max(0.12, 1 - blinkAmount * 0.9);
          leftEyeGroup.scale.y = sy;
          rightEyeGroup.scale.y = sy;
        }
      } else {
        headPivot.rotation.set(0.02, 0.1, 0);
        stageGroup.rotation.y = -0.14;
      }

      renderer.render(scene, camera);
    };

    renderFrame(0);

    if (!reducedMotion) {
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        if (!isVisible || !tabActive) return;
        renderFrame(clock.getElapsedTime());
      };
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisChange);
      window.removeEventListener("pointermove", onPointerMoveWindow);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("dblclick", onDoubleClick);
      window.removeEventListener("pointermove", onPointerMoveDrag);
      window.removeEventListener("pointerup", onPointerUp);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className={`avatar-fallback ${className}`}>
        <div className="avatar-fallback-badge">WebGL unavailable on this device</div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`avatar-stage ${className}`}
      role="img"
      aria-label="Custom 3D avatar modeled after Pavan Boga wearing a black turtleneck sweater with orange and white stripes at a glowing studio laptop"
    />
  );
};

export default HeroAvatar3D;
