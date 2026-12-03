"use client";

import { useReducedMotion, motion } from "framer-motion";
import {
  Building2,
  ClipboardCheck,
  Images,
  ListChecks,
  ScanLine,
  SearchCheck,
} from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { Scroll3D, TiltCard3D } from "@/components/Scroll3D";
import SectionHeading from "@/components/SectionHeading";

export const reasons = [
  {
    icon: ClipboardCheck,
    title: "Defined before arrival",
    copy: "Access, areas and expected outputs are agreed first, so the survey has a clear purpose.",
  },
  {
    icon: ScanLine,
    title: "Non-contact observations",
    copy: "The standard survey reads accessible surfaces without needing to open up finishes.",
  },
  {
    icon: Images,
    title: "Visual and thermal records",
    copy: "Selected images can be included alongside written observations where they add useful context.",
  },
  {
    icon: ListChecks,
    title: "Observations, not guesswork",
    copy: "Confirmed observations are kept separate from possibilities that still need verification.",
  },
  {
    icon: Building2,
    title: "Homes and commercial spaces",
    copy: "Residential and commercial enquiries are considered, with scope set case by case.",
  },
  {
    icon: SearchCheck,
    title: "A route to verification",
    copy: "Where follow-up is needed, the report identifies the kind of specialist or test that may help.",
  },
];

export const notIncluded = [
  {
    title: "Not a building survey",
    copy: "It does not certify structural safety, compliance or the overall condition of a property.",
  },
  {
    title: "Not a moisture test",
    copy: "Thermal patterns alone cannot confirm moisture. Independent verification may be required.",
  },
  {
    title: "Not a repair quote",
    copy: "The findings describe observations and next steps; they do not price or carry out repairs.",
  },
];

export default function WhyChooseUs() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="scroll-mt-24 bg-[#070B14]/75 py-24 text-white backdrop-blur-md sm:py-28 lg:py-32"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_0.7fr] lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="05 — Why this approach"
              titleId="why-us-heading"
              title="Clarity is part of the service."
              tone="dark"
              description="Thermal images can look compelling. Their value depends on context, careful interpretation and an honest account of what remains uncertain."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <p className="border-l border-orange pl-4 text-sm leading-6 text-white/80 lg:justify-self-end">
              Every survey focuses on documented surface observations, clear
              boundaries, and practical next steps.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid border-l border-t border-white/12 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, copy }, index) => (
            <Reveal key={title} delay={(index % 3) * 0.05}>
              <motion.article
                initial={prefersReducedMotion ? false : { rotateX: 10 }}
                whileInView={{ rotateX: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={
                  prefersReducedMotion ? undefined : { y: -2 }
                }
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={prefersReducedMotion ? undefined : { transformPerspective: 950 }}
                className="group h-full border-b border-r border-white/12 bg-white/[0.02] p-6 transition-colors duration-300 hover:bg-white/[0.06] sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/[0.06] text-orange transition-colors duration-300 group-hover:bg-orange group-hover:text-midnight">
                    <Icon
                      className="h-5 w-5 transition-transform duration-300 motion-safe:group-hover:scale-110"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </span>
                  <span
                    className="font-heading text-[11px] font-semibold tracking-[0.15em] text-white/75"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-7 text-base font-semibold text-white">
                  {title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-white/75">{copy}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <Scroll3D rotateXRange={[7, 0, -4]} yRange={[20, 0, -14]}>
            <div className="rounded-2xl border border-white/12 bg-[#0B1220]/90 p-7 text-white shadow-card backdrop-blur-xl sm:p-9">
              <div className="grid gap-8 lg:grid-cols-[0.6fr_1.4fr] lg:gap-12">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">
                    A clear boundary
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold leading-tight">
                    What the survey is not
                  </h3>
                </div>
                <div className="grid gap-6 sm:grid-cols-3">
                  {notIncluded.map((item) => (
                    <TiltCard3D
                      key={item.title}
                      maxTilt={5}
                      className="rounded-lg"
                    >
                      <div className="h-full rounded-lg border-t border-white/15 bg-white/[0.02] p-4 transition-colors hover:bg-white/[0.05]">
                        <h4 className="text-sm font-semibold text-white">
                          {item.title}
                        </h4>
                        <p className="mt-2 text-xs leading-5 text-white/75">
                          {item.copy}
                        </p>
                      </div>
                    </TiltCard3D>
                  ))}
                </div>
              </div>
            </div>
          </Scroll3D>
        </Reveal>
      </Container>
    </section>
  );
}
