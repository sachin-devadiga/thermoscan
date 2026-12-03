"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

/**
 * Full-viewport fixed Three.js 3D WebGL stage inspired by lusion.co.
 * Renders a live vertex-morphed thermal-spectrum TorusKnot sculpture, glowing wireframe
 * overlay, orbital gyroscope rings, cursor-tracked lights, and a 3D particle cosmos.
 */
export default function LusionWebGLStage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, 6.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;

    // Bright 3-point thermal studio lighting
    const ambient = new THREE.AmbientLight(0x3b82f6, 1.25);
    scene.add(ambient);

    const rimLight = new THREE.DirectionalLight(0xffffff, 2.8);
    rimLight.position.set(4, 5, 5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x0ea5e9, 1.8);
    fillLight.position.set(-4, -3, 4);
    scene.add(fillLight);

    const warmLight = new THREE.PointLight(0xf47b35, 42, 22);
    warmLight.position.set(2.5, 1.5, 3.2);
    scene.add(warmLight);

    const coolLight = new THREE.PointLight(0x0ea5e9, 36, 22);
    coolLight.position.set(-2.5, -1.5, 3.0);
    scene.add(coolLight);

    const group = new THREE.Group();
    scene.add(group);

    // 1. Thermal-spectrum vertex-colored TorusKnot sculpture
    const knotGeo = new THREE.TorusKnotGeometry(1.36, 0.44, 160, 28, 2, 3);
    const posAttrInit = knotGeo.attributes.position as THREE.BufferAttribute;
    const basePositions = new Float32Array(posAttrInit.array);
    const vertexColors = new Float32Array(posAttrInit.count * 3);

    const cCyan = new THREE.Color(0x0ea5e9);
    const cNavy = new THREE.Color(0x2463a6);
    const cOrange = new THREE.Color(0xf47b35);
    const cAmber = new THREE.Color(0xf59e0b);
    const tempColor = new THREE.Color();

    for (let i = 0; i < posAttrInit.count; i++) {
      const vx = posAttrInit.getX(i);
      const vy = posAttrInit.getY(i);
      const tGrad = Math.min(1, Math.max(0, (vx + vy + 2.4) / 4.8));
      if (tGrad < 0.35) {
        tempColor.lerpColors(cCyan, cNavy, tGrad / 0.35);
      } else if (tGrad < 0.72) {
        tempColor.lerpColors(cNavy, cOrange, (tGrad - 0.35) / 0.37);
      } else {
        tempColor.lerpColors(cOrange, cAmber, (tGrad - 0.72) / 0.28);
      }
      vertexColors[i * 3] = tempColor.r;
      vertexColors[i * 3 + 1] = tempColor.g;
      vertexColors[i * 3 + 2] = tempColor.b;
    }
    knotGeo.setAttribute("color", new THREE.BufferAttribute(vertexColors, 3));

    const knotMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      emissive: 0x0c1b33,
      emissiveIntensity: 0.55,
      roughness: 0.26,
      metalness: 0.28,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    group.add(knotMesh);

    // Subtle luminous wireframe topology overlay
    const knotWireMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.1,
    });
    const knotWireMesh = new THREE.Mesh(knotGeo, knotWireMat);
    knotWireMesh.scale.setScalar(1.006);
    group.add(knotWireMesh);

    // 2. Outer translucent wireframe icosahedron cage
    const cageGeo = new THREE.IcosahedronGeometry(2.6, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0x0ea5e9,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    group.add(cageMesh);

    // 3. Dual glowing orbital rings
    const ringGeo1 = new THREE.TorusGeometry(3.0, 0.016, 12, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xf47b35,
      transparent: true,
      opacity: 0.58,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.36;
    group.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(3.4, 0.012, 12, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x0ea5e9,
      transparent: true,
      opacity: 0.42,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.y = Math.PI * 0.28;
    ring2.rotation.x = -Math.PI * 0.22;
    group.add(ring2);

    // 4. Orbiting thermal satellite spheres
    const satGeo = new THREE.SphereGeometry(0.12, 20, 20);
    const satOrangeMat = new THREE.MeshStandardMaterial({
      color: 0xf47b35,
      emissive: 0xf47b35,
      emissiveIntensity: 1.2,
      roughness: 0.2,
    });
    const satCyanMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      emissive: 0x0ea5e9,
      emissiveIntensity: 1.1,
      roughness: 0.2,
    });
    const satellites: Array<{ mesh: THREE.Mesh; radius: number; speed: number; phase: number }> = [];
    for (let i = 0; i < 6; i++) {
      const mesh = new THREE.Mesh(satGeo, i % 2 === 0 ? satOrangeMat : satCyanMat);
      group.add(mesh);
      satellites.push({
        mesh,
        radius: 2.35 + (i % 3) * 0.42,
        speed: 0.45 + i * 0.11,
        phase: (i / 6) * Math.PI * 2,
      });
    }

    // 5. 3D Star/Particle depth cosmos
    const particleCount = 950;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const warmColor = new THREE.Color(0xf47b35);
    const coolColor = new THREE.Color(0x0ea5e9);
    const whiteColor = new THREE.Color(0xf8fafc);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      pPositions[i3] = ((Math.sin(i * 12.9898) * 43758.5453) % 1 - 0.5) * 26;
      pPositions[i3 + 1] = ((Math.sin(i * 78.233) * 24634.6345) % 1 - 0.5) * 24;
      pPositions[i3 + 2] = ((Math.sin(i * 39.425) * 19532.1234) % 1 - 0.5) * 24 - 2;

      const c = i % 5 === 0 ? warmColor : i % 3 === 0 ? coolColor : whiteColor;
      pColors[i3] = c.r;
      pColors[i3 + 1] = c.g;
      pColors[i3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(pColors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const state = {
      mouseX: 0,
      mouseY: 0,
      targetMouseX: 0,
      targetMouseY: 0,
      scrollProgress: 0,
      smoothScroll: 0,
      clickBurst: 0,
    };

    const handleMouseMove = (event: MouseEvent) => {
      state.targetMouseX = (event.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      state.targetMouseY = -((event.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
    };

    const handleClick = () => {
      state.clickBurst = 1;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      state.scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const handleResize = () => {
      if (!renderer) return;
      camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("click", handleClick, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    handleScroll();

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      const t = clock.getElapsedTime();

      state.mouseX += (state.targetMouseX - state.mouseX) * 0.06;
      state.mouseY += (state.targetMouseY - state.mouseY) * 0.06;
      state.smoothScroll += (state.scrollProgress - state.smoothScroll) * 0.065;
      state.clickBurst *= 0.93;

      const s = state.smoothScroll;

      const targetPosX =
        s < 0.25
          ? 0.9 - s * 3.6
          : s < 0.6
          ? Math.sin((s - 0.25) * Math.PI * 2) * 1.4
          : (s - 0.6) * 2.0;
      const targetPosY = Math.sin(s * Math.PI * 2) * 0.35;
      const targetScale = 1.05 + Math.sin(s * Math.PI) * 0.22 + state.clickBurst * 0.14;

      group.position.x = targetPosX + state.mouseX * 0.34;
      group.position.y = targetPosY + state.mouseY * 0.26;
      group.scale.setScalar(targetScale);

      group.rotation.y = t * 0.24 + state.mouseX * 0.58 + s * Math.PI * 2.2;
      group.rotation.x = Math.sin(t * 0.35) * 0.25 + state.mouseY * 0.42 + s * 1.4;

      const posAttr = knotGeo.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const waveAmp = 0.06 + state.clickBurst * 0.1 + Math.abs(state.mouseX) * 0.03;
      for (let i = 0; i < arr.length; i += 3) {
        const bx = basePositions[i];
        const by = basePositions[i + 1];
        const bz = basePositions[i + 2];
        const wave =
          Math.sin(bx * 2.6 + t * 2.1 + s * 6) *
          Math.cos(by * 2.4 - t * 1.7) *
          waveAmp;
        arr[i] = bx + bx * wave;
        arr[i + 1] = by + by * wave;
        arr[i + 2] = bz + bz * wave;
      }
      posAttr.needsUpdate = true;

      cageMesh.rotation.y = -t * 0.14;
      cageMesh.rotation.z = t * 0.1;
      ring1.rotation.z = t * 0.35;
      ring2.rotation.z = -t * 0.28;

      for (const sat of satellites) {
        const angle = t * sat.speed + sat.phase;
        sat.mesh.position.set(
          Math.cos(angle) * sat.radius,
          Math.sin(angle * 1.3) * (sat.radius * 0.45),
          Math.sin(angle) * sat.radius
        );
      }

      warmLight.position.x = 2.8 + state.mouseX * 3.4;
      warmLight.position.y = 1.6 + state.mouseY * 2.8;
      coolLight.position.x = -2.8 - state.mouseX * 2.6;
      coolLight.position.y = -1.6 - state.mouseY * 2.2;

      camera.position.x = state.mouseX * 0.45;
      camera.position.y = state.mouseY * 0.32;
      camera.position.z = 6.2 - Math.sin(s * Math.PI) * 1.1;
      camera.lookAt(0, 0, 0);

      particles.rotation.y = t * 0.035 + state.mouseX * 0.12;
      particles.rotation.x = s * 0.65 + state.mouseY * 0.08;

      renderer?.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      knotGeo.dispose();
      knotMat.dispose();
      knotWireMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      satGeo.dispose();
      satOrangeMat.dispose();
      satCyanMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer?.dispose();
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(80%_70%_at_70%_30%,rgba(244,123,53,0.16),rgba(14,165,233,0.1)_45%,#060911_85%)]"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#060911]"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_45%,rgba(6,9,17,0.52)_100%)]" />
    </div>
  );
}
