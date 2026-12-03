"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export default function ThermalCursor() {
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);
  const opacityRaw = useMotionValue(0);
  const scaleRaw = useMotionValue(1);

  const ringX = useSpring(mouseX, { stiffness: 250, damping: 26, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 250, damping: 26, mass: 0.45 });
  const opacity = useSpring(opacityRaw, { stiffness: 260, damping: 28 });
  const ringScale = useSpring(scaleRaw, { stiffness: 320, damping: 26 });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      opacityRaw.set(1);

      const target = event.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a, button, summary, [role='tab'], input, select, textarea")
      );
      scaleRaw.set(interactive ? 1.75 : 1);
    };

    const handleLeave = () => {
      opacityRaw.set(0);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY, opacityRaw, prefersReducedMotion, scaleRaw]);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] hidden lg:block"
    >
      {/* Ambient soft thermal spotlight */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          opacity,
        }}
        className="h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(244,123,53,0.18),rgba(14,165,233,0.08)_45%,transparent_72%)] blur-xl"
      />
      {/* Precision outer reticle ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          opacity,
          scale: ringScale,
        }}
        className="fixed left-0 top-0 h-8 w-8 rounded-full border border-orange/75 backdrop-blur-[1px]"
      />
      {/* Instant inner thermal dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
          opacity,
        }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-orange"
      />
    </div>
  );
}
