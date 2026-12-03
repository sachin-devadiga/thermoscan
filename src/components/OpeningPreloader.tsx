"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export default function OpeningPreloader() {
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const duration = 950;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setIsDone(true), 180);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {!isDone ? (
        <motion.div
          key="opening-preloader"
          aria-hidden="true"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.78, ease: [0.77, 0, 0.175, 1] },
          }}
          className="fixed inset-0 z-[120] flex flex-col justify-between overflow-hidden bg-[#040810] px-6 py-8 text-white sm:px-12 sm:py-10"
        >
          {/* Ambient thermal radial glow */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_50%_at_50%_50%,rgba(244,123,53,0.16),rgba(14,165,233,0.08)_48%,transparent_80%)]" />

          {/* Corner L-bracket calibration reticles */}
          <div className="pointer-events-none absolute left-6 top-6 h-6 w-6 border-l border-t border-orange/60 sm:left-12 sm:top-10" />
          <div className="pointer-events-none absolute right-6 top-6 h-6 w-6 border-r border-t border-sky-400/50 sm:right-12 sm:top-10" />
          <div className="pointer-events-none absolute bottom-6 left-6 h-6 w-6 border-b border-l border-sky-400/50 sm:bottom-10 sm:left-12" />
          <div className="pointer-events-none absolute bottom-6 right-6 h-6 w-6 border-b border-r border-orange/60 sm:bottom-10 sm:right-12" />

          <div className="relative flex items-center justify-between pt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60 sm:pt-6">
            <span>ThermoScan // Lab</span>
            <span>IR Optics Calibration</span>
          </div>

          <div className="relative mx-auto flex w-full max-w-2xl flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: -12 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.03] shadow-[0_0_40px_-10px_rgba(244,123,53,0.45)]"
            >
              <span className="h-5 w-5 rotate-45 border-2 border-orange" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="font-heading text-4xl font-semibold tracking-[-0.045em] text-white sm:text-6xl"
            >
              ThermoScan
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.4 }}
              className="mt-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-orange"
            >
              Detect · Analyse · Protect
            </motion.p>

            {/* Signature thermal spectrum progress bar */}
            <div className="mt-8 h-[2px] w-full max-w-md overflow-hidden rounded-full bg-white/10">
              <div
                style={{ width: `${progress}%` }}
                className="thermal-spectrum-bar h-full transition-[width] duration-75"
              />
            </div>
          </div>

          <div className="relative flex items-end justify-between pb-4 sm:pb-6">
            <span className="text-[11px] uppercase tracking-[0.18em] text-white/55">
              Thermal Inspection Services
            </span>
            <span className="font-heading text-4xl font-bold tabular-nums tracking-[-0.04em] text-white sm:text-6xl">
              {String(progress).padStart(3, "0")}
              <span className="text-orange">%</span>
            </span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
