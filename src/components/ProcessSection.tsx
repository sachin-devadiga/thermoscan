"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Check, ClipboardList } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const steps = [
  {
    number: "01",
    title: "Describe the concern",
    copy: "Share the symptoms, location and property type. This is used to decide whether thermal imaging is a sensible next step.",
  },
  {
    number: "02",
    title: "Agree scope and access",
    copy: "Confirm the areas to be visited, safe access, relevant preparation and the agreed output. Any fee should be clear before booking.",
  },
  {
    number: "03",
    title: "Survey accessible areas",
    copy: "Thermal and visual observations are recorded without opening up finishes. Weather, heating, ventilation and surface materials affect what can be seen.",
  },
  {
    number: "04",
    title: "Review the findings",
    copy: "Receive the agreed written output with selected images, plainly worded observations, limitations and recommended next steps.",
  },
];

const preparation = [
  "Note when the concern appears and what seems to trigger it",
  "Make the relevant rooms and access points available",
  "Share any recent leaks, repairs or renovation work",
  "Follow any pre-visit guidance about heating, cooling or water use",
];

export default function ProcessSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 80%", "end 45%"],
  });
  const spineScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative scroll-mt-24 overflow-hidden border-y border-white/10 bg-[#080D18]/75 py-24 text-white backdrop-blur-md sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-px bg-white/10 lg:block"
      />
      <Container className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="04 — How it works"
                titleId="process-heading"
                title="A measured process, from first question to next step."
                description="The aim is not to produce a dramatic image. It is to give you a clear, defensible starting point for the decision that follows."
                tone="dark"
              />
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-10 rounded-xl border border-white/10 bg-white/[0.04] p-6">
                <div className="flex items-center gap-3">
                  <ClipboardList
                    className="h-5 w-5 text-orange"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <h3 className="text-base font-semibold text-white">
                    Before the visit
                  </h3>
                </div>
                <ul className="mt-5 space-y-3">
                  {preparation.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-6 text-white/70"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-orange"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-6 max-w-md text-xs leading-5 text-white/75">
                No opening-up, repairs, pressure testing or certification are
                included unless expressly agreed as a separate scope.
              </p>
            </Reveal>
          </div>

          <div className="relative lg:pt-4">
            {!prefersReducedMotion ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-16 left-0 top-4 hidden w-px bg-white/10 lg:block"
              >
                <motion.div
                  style={{ scaleY: spineScale, transformOrigin: "top" }}
                  className="h-full w-full bg-orange"
                />
              </div>
            ) : null}
            <ol ref={listRef} className="border-t border-white/15 lg:pl-7">
              {steps.map((step, index) => {
                const isActive = activeStepIndex === index;
                return (
                  <li
                    key={step.number}
                    onMouseEnter={() => setActiveStepIndex(index)}
                    onFocus={() => setActiveStepIndex(index)}
                    className="relative border-b border-white/15"
                  >
                    {isActive && !prefersReducedMotion ? (
                      <motion.div
                        layoutId="process-step-highlight"
                        aria-hidden="true"
                        transition={{ type: "spring", stiffness: 320, damping: 30 }}
                        className="pointer-events-none absolute inset-0 rounded-lg bg-white/[0.04]"
                      />
                    ) : null}
                    <Reveal delay={index * 0.06}>
                      <motion.div
                        initial={prefersReducedMotion ? false : { rotateX: 12 }}
                        whileInView={{ rotateX: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        whileHover={prefersReducedMotion ? undefined : { x: 6 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        style={prefersReducedMotion ? undefined : { transformPerspective: 950 }}
                        className="group relative grid grid-cols-[2.25rem_1fr] gap-4 px-3 py-6 sm:grid-cols-[3rem_1fr] sm:gap-6 sm:px-4 sm:py-7"
                      >
                        <span
                          className="font-heading text-sm font-semibold text-orange transition-transform duration-300 motion-safe:group-hover:scale-110"
                          aria-hidden="true"
                        >
                          {step.number}
                        </span>
                        <div>
                          <h3 className="text-lg font-semibold text-white transition-colors group-hover:text-orange">
                            {step.title}
                          </h3>
                          <p className="mt-2 max-w-xl text-sm leading-6 text-white/65">
                            {step.copy}
                          </p>
                        </div>
                      </motion.div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
            <Reveal delay={0.25}>
              <div className="mt-8 flex items-start gap-3">
                <motion.span
                  className="mt-1 h-8 w-px shrink-0 animate-[hero-thermal-flash_4s_ease-out_infinite] bg-orange"
                  aria-hidden="true"
                />
                <p className="max-w-xl text-sm leading-6 text-white/60">
                  If the conditions on the day prevent a useful observation of a
                  particular area, that will be stated in the findings rather
                  than filled in with a guess.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
