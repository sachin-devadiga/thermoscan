"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check, CloudRain, ScanSearch, Waves, Wind, X } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { Scroll3D, ScrollWordReveal, TiltCard3D } from "@/components/Scroll3D";
import SectionHeading from "@/components/SectionHeading";

const signals = [
  {
    icon: Waves,
    title: "A stain that keeps returning",
    copy: "Paint can disguise a surface. It cannot explain why the same patch reappears after rain, a shower or earlier plumbing work.",
  },
  {
    icon: Wind,
    title: "A smell without a source",
    copy: "A persistent musty smell may point to dampness in a place that is difficult to see. A thermal survey can help decide where to look next.",
  },
  {
    icon: CloudRain,
    title: "A cold patch or unexplained damp",
    copy: "Condensation, insulation gaps, air movement and moisture can all change how a surface behaves. Thermal imaging records those differences.",
  },
];

export default function ProblemSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="why-it-matters"
      aria-labelledby="problem-heading"
      className="scroll-mt-24 bg-[#070B14]/70 py-24 text-white backdrop-blur-[2px] sm:py-28 lg:py-32"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="01 — Start here"
            titleId="problem-heading"
            title="Damp is rarely just a stain."
            tone="dark"
            description={
              <ScrollWordReveal
                text="The visible sign is often the end of a longer story. A careful thermal survey can help you decide what deserves closer investigation — without pretending the image is a diagnosis."
                className="text-white/85"
              />
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {signals.map(({ icon: Icon, title, copy }, index) => (
            <Reveal key={title} delay={index * 0.06} className="h-full">
              <TiltCard3D maxTilt={5} className="h-full rounded-2xl">
                <motion.article
                  initial={prefersReducedMotion ? false : { rotateX: 10 }}
                  whileInView={{ rotateX: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  style={prefersReducedMotion ? undefined : { transformPerspective: 1000 }}
                  className="group h-full rounded-2xl border border-white/12 bg-white/[0.04] p-7 backdrop-blur-xl transition-[border-color,background-color,border-radius] duration-500 hover:rounded-[1.75rem] hover:border-orange/45 hover:bg-white/[0.07] sm:p-8"
                >
                  <div className="flex items-start justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.06] text-orange transition-colors duration-300 group-hover:bg-orange group-hover:text-midnight">
                      <Icon
                        className="h-5 w-5 transition-transform duration-300 motion-safe:group-hover:scale-110"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </span>
                    <span
                      className="font-heading text-xs font-semibold tracking-[0.16em] text-white/75"
                      aria-hidden="true"
                    >
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-8 text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/75">{copy}</p>
                </motion.article>
              </TiltCard3D>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <Scroll3D rotateXRange={[7, 0, -4]} yRange={[22, 0, -14]}>
            <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0B1220]/85 text-white shadow-card backdrop-blur-xl">
            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "0% 50%" }}
              className="thermal-spectrum-bar h-1 w-full"
            />
            <div className="grid gap-8 p-7 sm:p-9 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:gap-12 lg:p-10">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-orange">
                  <ScanSearch
                    className="h-5 w-5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </span>
                <h3 className="mt-6 text-2xl font-semibold leading-tight text-white">
                  A useful clue, not a verdict.
                </h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-white/70">
                  Thermal imaging is one part of an investigation. It records
                  surface conditions; it does not prove the cause or rule out
                  hidden problems.
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="border-t border-white/15 pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-orange">
                    What it can do
                  </p>
                  <ul className="mt-4 space-y-3 text-sm leading-6 text-white/80">
                    <li className="flex items-start gap-2.5">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-orange"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      Show temperature differences across accessible surfaces
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-orange"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      Support a targeted follow-up with a visual record
                    </li>
                  </ul>
                </div>
                <div className="border-t border-white/15 pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/50">
                    What it cannot do
                  </p>
                  <ul className="mt-4 space-y-3 text-sm leading-6 text-white/70">
                    <li className="flex items-start gap-2.5">
                      <X
                        className="mt-1 h-4 w-4 shrink-0 text-white/40"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      Confirm moisture without independent verification
                    </li>
                    <li className="flex items-start gap-2.5">
                      <X
                        className="mt-1 h-4 w-4 shrink-0 text-white/40"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      Find every hidden defect or guarantee an outcome
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          </Scroll3D>
        </Reveal>
      </Container>
    </section>
  );
}
