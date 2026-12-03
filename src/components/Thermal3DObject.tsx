"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

const PHI = (1 + Math.sqrt(5)) / 2;
const RAW_VERTS: Vec3[] = [
  { x: -1, y: PHI, z: 0 },
  { x: 1, y: PHI, z: 0 },
  { x: -1, y: -PHI, z: 0 },
  { x: 1, y: -PHI, z: 0 },
  { x: 0, y: -1, z: PHI },
  { x: 0, y: 1, z: PHI },
  { x: 0, y: -1, z: -PHI },
  { x: 0, y: 1, z: -PHI },
  { x: PHI, y: 0, z: -1 },
  { x: PHI, y: 0, z: 1 },
  { x: -PHI, y: 0, z: -1 },
  { x: -PHI, y: 0, z: 1 },
].map((v) => {
  const len = Math.hypot(v.x, v.y, v.z);
  return { x: v.x / len, y: v.y / len, z: v.z / len };
});

const FACES: [number, number, number][] = [
  [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
  [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
  [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
  [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
];

const EDGES: [number, number][] = Array.from(
  new Set(
    FACES.flatMap(([a, b, c]) => [
      [Math.min(a, b), Math.max(a, b)].join("-"),
      [Math.min(b, c), Math.max(b, c)].join("-"),
      [Math.min(c, a), Math.max(c, a)].join("-"),
    ])
  )
).map((key) => key.split("-").map(Number) as [number, number]);

interface Thermal3DObjectProps {
  className?: string;
}

/**
 * Interactive real-time 3D wireframe polyhedron, inner thermal core,
 * and multi-axis gyroscope rings reacting to pointer movement, click pulse, and scroll.
 */
export default function Thermal3DObject({ className }: Thermal3DObjectProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rotX = 0.45;
    let rotY = 0.25;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let pulseBoost = 0;
    let scrollBoost = 0;
    let lastScrollY = window.scrollY;
    let rafId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      const size = Math.min(parent?.clientWidth || 340, 420);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const onMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      targetMouseX = Math.max(-1, Math.min(1, (event.clientX - cx) / 420));
      targetMouseY = Math.max(-1, Math.min(1, (event.clientY - cy) / 420));
    };

    const onScroll = () => {
      const delta = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      scrollBoost = Math.min(0.16, scrollBoost + delta * 0.0005);
    };

    const onClick = () => {
      pulseBoost = 1;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    canvas.addEventListener("click", onClick);

    const rotate = (v: Vec3, ax: number, ay: number): Vec3 => {
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = v.x * cosY - v.z * sinY;
      const z1 = v.z * cosY + v.x * sinY;

      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = v.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + v.y * sinX;
      return { x: x1, y: y2, z: z2 };
    };

    const drawRing = (
      cx: number,
      cy: number,
      scaleBase: number,
      radiusMult: number,
      ax: number,
      ay: number,
      color: string
    ) => {
      ctx.beginPath();
      for (let step = 0; step <= 56; step++) {
        const angle = (step / 56) * Math.PI * 2;
        const ringPt = rotate(
          {
            x: Math.cos(angle) * radiusMult,
            y: Math.sin(angle) * radiusMult,
            z: 0,
          },
          ax,
          ay
        );
        const persp = 2.9 / (2.9 - ringPt.z);
        const px = cx + ringPt.x * scaleBase * persp;
        const py = cy + ringPt.y * scaleBase * persp;
        if (step === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    };

    const draw = (now: number) => {
      const w = canvas.clientWidth || 320;
      const h = canvas.clientHeight || 320;
      const cx = w / 2;
      const cy = h / 2;

      ctx.clearRect(0, 0, w, h);

      rotY += 0.007 + targetMouseX * 0.018 + scrollBoost;
      rotX += 0.0045 + targetMouseY * 0.014;
      scrollBoost *= 0.92;
      pulseBoost *= 0.92;

      const scaleBase = Math.min(w, h) * (0.28 + pulseBoost * 0.045);
      const t = now * 0.001;

      // Thermal volumetric glow
      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, scaleBase * 1.6);
      glow.addColorStop(0, `rgba(244, 123, 53, ${0.32 + pulseBoost * 0.25})`);
      glow.addColorStop(0.5, "rgba(14, 165, 233, 0.14)");
      glow.addColorStop(1, "rgba(4, 8, 16, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, scaleBase * 1.6, 0, Math.PI * 2);
      ctx.fill();

      // Outer polyhedron
      const rotated = RAW_VERTS.map((v) => rotate(v, rotX, rotY));
      const projected = rotated.map((v) => {
        const perspective = 2.9 / (2.9 - v.z);
        return {
          x: cx + v.x * scaleBase * perspective,
          y: cy + v.y * scaleBase * perspective,
          z: v.z,
        };
      });

      const sortedFaces = FACES.map(([i, j, k]) => ({
        indices: [i, j, k],
        avgZ: (rotated[i].z + rotated[j].z + rotated[k].z) / 3,
      })).sort((a, b) => a.avgZ - b.avgZ);

      for (const face of sortedFaces) {
        if (face.avgZ < -0.2) continue;
        const [i, j, k] = face.indices;
        const light = Math.max(0, (face.avgZ + 1) * 0.5);
        ctx.fillStyle = `rgba(20, 43, 69, ${0.16 + light * 0.3})`;
        ctx.beginPath();
        ctx.moveTo(projected[i].x, projected[i].y);
        ctx.lineTo(projected[j].x, projected[j].y);
        ctx.lineTo(projected[k].x, projected[k].y);
        ctx.closePath();
        ctx.fill();
      }

      for (const [i, j] of EDGES) {
        const depth = (rotated[i].z + rotated[j].z) * 0.5;
        const alpha = 0.28 + (depth + 1) * 0.36;
        ctx.strokeStyle =
          depth > 0
            ? `rgba(244, 123, 53, ${Math.min(0.95, alpha)})`
            : `rgba(14, 165, 233, ${Math.max(0.22, alpha * 0.8)})`;
        ctx.lineWidth = depth > 0 ? 1.6 : 1;
        ctx.beginPath();
        ctx.moveTo(projected[i].x, projected[i].y);
        ctx.lineTo(projected[j].x, projected[j].y);
        ctx.stroke();
      }

      // Inner counter-rotating thermal core
      const innerRot = RAW_VERTS.map((v) => rotate(v, -rotX * 1.4, -rotY * 1.5));
      const innerProj = innerRot.map((v) => {
        const persp = 2.9 / (2.9 - v.z * 0.52);
        return {
          x: cx + v.x * scaleBase * 0.52 * persp,
          y: cy + v.y * scaleBase * 0.52 * persp,
        };
      });
      ctx.strokeStyle = "rgba(245, 158, 11, 0.42)";
      ctx.lineWidth = 0.9;
      for (const [i, j] of EDGES) {
        ctx.beginPath();
        ctx.moveTo(innerProj[i].x, innerProj[i].y);
        ctx.lineTo(innerProj[j].x, innerProj[j].y);
        ctx.stroke();
      }

      // Dual 3D gyroscope orbital rings
      drawRing(
        cx,
        cy,
        scaleBase,
        1.32,
        Math.sin(t * 0.45) * 0.55 + 1.05,
        t * 0.4 + targetMouseX,
        "rgba(14, 165, 233, 0.42)"
      );
      drawRing(
        cx,
        cy,
        scaleBase,
        1.48,
        Math.cos(t * 0.38) * 0.65 - 0.85,
        -t * 0.32 + targetMouseY,
        "rgba(244, 123, 53, 0.34)"
      );

      for (const p of projected) {
        const isFront = p.z > 0;
        ctx.fillStyle = isFront ? "#F47B35" : "rgba(14, 165, 233, 0.8)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, isFront ? 2.8 : 1.7, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      canvas.removeEventListener("click", onClick);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      title="Interactive 3D thermal prism"
      className={cn("h-72 w-72 cursor-pointer sm:h-80 sm:w-80", className)}
    />
  );
}
