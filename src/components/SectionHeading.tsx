"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  titleId?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  titleId,
  tone = "dark",
  align = "left",
  className,
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      style={prefersReducedMotion ? undefined : { perspective: "950px" }}
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p
        className={cn(
          "mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em]",
          isDark ? "text-orange" : "text-blue",
          align === "center" && "justify-center"
        )}
      >
        <motion.span
          initial={prefersReducedMotion ? false : { scaleX: 0.25 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "0% 50%" }}
          className="h-px w-7 bg-orange"
          aria-hidden="true"
        />
        {eyebrow}
      </p>
      <motion.h2
        id={titleId}
        initial={prefersReducedMotion ? false : { y: 14, rotateX: 8 }}
        whileInView={{ y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "text-3xl font-semibold leading-[1.06] tracking-[-0.04em] sm:text-5xl lg:text-[3.25rem]",
          isDark ? "text-white" : "text-navy"
        )}
      >
        {title}
      </motion.h2>
      {description ? (
        <motion.div
          initial={prefersReducedMotion ? false : { y: 10 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "mt-5 max-w-2xl text-[15px] leading-7 sm:text-base",
            isDark ? "text-white/80" : "text-ink/75"
          )}
        >
          {description}
        </motion.div>
      ) : null}
    </div>
  );
}
