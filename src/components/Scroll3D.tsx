"use client";

import {
  useRef,
  type MouseEvent,
  type ReactNode,
} from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface Scroll3DProps {
  children: ReactNode;
  className?: string;
  rotateXRange?: [number, number, number];
  yRange?: [number, number, number];
  scaleRange?: [number, number, number];
  perspective?: number;
}

/**
 * Applies scroll-driven 3D perspective depth (rotateX, parallax Y, subtle scale)
 * without altering opacity, keeping content accessible and contrast-safe.
 */
export function Scroll3D({
  children,
  className,
  rotateXRange = [11, 0, -5],
  yRange = [32, 0, -20],
  scaleRange = [0.95, 1, 0.98],
  perspective = 1050,
}: Scroll3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const rotateX = useTransform(smoothProgress, [0, 0.5, 1], rotateXRange);
  const y = useTransform(smoothProgress, [0, 0.5, 1], yRange);
  const scale = useTransform(smoothProgress, [0, 0.5, 1], scaleRange);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      style={{ perspective: `${perspective}px` }}
      className={cn("will-change-transform", className)}
    >
      <motion.div
        style={{
          rotateX,
          y,
          scale,
          transformStyle: "preserve-3d",
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  perspective?: number;
  glare?: boolean;
}

/**
 * Interactive 3D perspective card that responds smoothly to pointer movement
 * with an optional thermal edge sheen, resetting cleanly on pointer leave.
 */
export function TiltCard3D({
  children,
  className,
  maxTilt = 6,
  perspective = 950,
  glare = true,
}: TiltCard3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacityRaw = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 260, damping: 24 });
  const glareOpacity = useSpring(glareOpacityRaw, { stiffness: 240, damping: 26 });

  const glareBackground = useMotionTemplate`radial-gradient(360px circle at ${glareX}% ${glareY}%, rgba(244, 123, 53, 0.14), transparent 70%)`;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rotateYRaw.set((px - 0.5) * maxTilt * 2);
    rotateXRaw.set((0.5 - py) * maxTilt * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacityRaw.set(1);
  };

  const handleMouseLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    glareOpacityRaw.set(0);
  };

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformPerspective: perspective,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={cn("relative", className)}
    >
      {children}
      {glare ? (
        <motion.div
          aria-hidden="true"
          style={{
            opacity: glareOpacity,
            background: glareBackground,
          }}
          className="pointer-events-none absolute inset-0 rounded-xl"
        />
      ) : null}
    </motion.div>
  );
}

interface KineticScrubBandProps {
  text: string;
  className?: string;
}

/**
 * Scroll-scrubbed horizontal typography band inspired by editorial WebGL sites.
 * Moves smoothly horizontally in direct response to vertical scroll progress.
 */
export function KineticScrubBand({ text, className }: KineticScrubBandProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });
  const x = useTransform(smooth, [0, 1], ["6%", "-18%"]);

  if (prefersReducedMotion) {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "overflow-hidden py-5 text-center font-heading text-3xl font-bold uppercase tracking-[-0.03em] text-white/15 sm:text-5xl",
          className
        )}
      >
        {text}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("overflow-hidden py-5 select-none", className)}
    >
      <motion.p
        style={{ x }}
        className="whitespace-nowrap font-heading text-4xl font-bold uppercase tracking-[-0.04em] text-white/[0.12] sm:text-6xl lg:text-7xl"
      >
        {text} · {text}
      </motion.p>
    </div>
  );
}

/**
 * Scroll-velocity 3D physics container: applies subtle elastic 3D skew/tilt
 * proportional to scroll speed, settling smoothly back to flat when stopped.
 */
export function Velocity3DWrapper({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 40,
    stiffness: 260,
  });
  const skewY = useTransform(smoothVelocity, [-1800, 1800], [-1.4, 1.4]);
  const rotateX = useTransform(smoothVelocity, [-1800, 1800], [2.4, -2.4]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      style={{
        transformPerspective: 1200,
        skewY,
        rotateX,
      }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered column parallax offset for Lusion-style asymmetric editorial grids.
 */
export function ScrollParallaxColumn({
  children,
  offset = 36,
  className,
}: {
  children: ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });
  const y = useTransform(smooth, [0, 1], [offset, -offset]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div ref={ref} style={{ y }} className={cn(className)}>
      {children}
    </motion.div>
  );
}

/**
 * Scroll-driven progressive word brightness reveal for editorial statements.
 */
export function ScrollWordReveal({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end 55%"],
  });

  const words = text.split(" ");

  if (prefersReducedMotion) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = start + 1 / words.length;
        return (
          <ScrubWord
            key={`${word}-${index}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
            hasSpace={index < words.length - 1}
          />
        );
      })}
    </p>
  );
}

function ScrubWord({
  word,
  progress,
  range,
  hasSpace,
}: {
  word: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
  hasSpace: boolean;
}) {
  const opacity = useTransform(progress, range, [0.78, 1]);
  return (
    <span>
      <motion.span style={{ opacity }} className="inline-block">
        {word}
      </motion.span>
      {hasSpace ? " " : null}
    </span>
  );
}
