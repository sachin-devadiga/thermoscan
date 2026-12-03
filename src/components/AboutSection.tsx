"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ClipboardCheck,
  Info,
  MessageSquareText,
  ScanLine,
} from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { Scroll3D, TiltCard3D } from "@/components/Scroll3D";

const principles = [
  {
    icon: ClipboardCheck,
    title: "Defined scope",
    copy: "Access, areas and expected outputs are discussed before the visit.",
  },
  {
    icon: ScanLine,
    title: "Non-contact first",
    copy: "The standard survey reads surfaces from a distance without opening them up.",
  },
  {
    icon: MessageSquareText,
    title: "Plain language",
    copy: "Observations, possibilities and limitations are kept clearly separate.",
  },
];

const audiences = [
  "Homeowners & buyers",
  "Apartment owners",
  "Property managers",
  "Facilities teams",
];

export default function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 border-y border-white/10 bg-[#080D18]/80 py-24 text-white backdrop-blur-md sm:py-28 lg:py-32"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          <Reveal className="order-2 lg:order-1">
            <Scroll3D rotateXRange={[7, 0, -4]} yRange={[24, 0, -18]}>
              <div className="relative">
                <motion.div
                  aria-hidden="true"
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.88 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -bottom-4 -left-4 h-32 w-32 border-b border-l border-orange/70 sm:h-44 sm:w-44"
                />
                <TiltCard3D maxTilt={5} perspective={1050} className="rounded-2xl">
                  <figure className="group">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/12 bg-midnight shadow-card transition-[border-radius] duration-500 group-hover:rounded-[2rem]">
                      <Image
                        src="/images/about-inspection.jpg"
                        alt="Illustrative stock photograph of a surveyor in a hard hat checking a wall socket in an empty room"
                        fill
                        sizes="(min-width: 1024px) 42vw, (min-width: 640px) 80vw, 92vw"
                        className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
                      />
                      <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-midnight/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/90 backdrop-blur-sm">
                        Illustrative image
                      </span>
                    </div>
                    <figcaption className="mt-3 text-xs leading-5 text-white/75">
                      Licensed stock photography. Not a client project or a
                      representation of survey results.
                    </figcaption>
                  </figure>
                </TiltCard3D>
              </div>
            </Scroll3D>
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <p className="mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-orange">
                <span className="h-px w-7 bg-orange" aria-hidden="true" />
                02 — About the service
              </p>
              <h2
                id="about-heading"
                className="text-3xl font-semibold leading-[1.06] tracking-[-0.04em] text-white sm:text-5xl lg:text-[3.25rem]"
              >
                A clearer picture before you open up a wall.
              </h2>
            </Reveal>

            <Reveal delay={0.07}>
              <div className="mt-6 space-y-4 text-[15px] leading-7 text-white/80">
                <p>
                  Thermal imaging gives you a second way to look at a building.
                  It does not replace a building survey or a plumber — it helps
                  focus the next conversation.
                </p>
                <p>
                  Surveys are arranged around a specific concern: a damp wall, a
                  ceiling mark, a suspected leak or a broader pre-purchase
                  review. The scope and access are agreed before the visit. On
                  site, thermal imaging is used alongside visual observations,
                  then the images are explained clearly — including what they
                  cannot confirm.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-8 grid gap-5 border-y border-white/12 py-7 sm:grid-cols-3">
                {principles.map(({ icon: Icon, title, copy }) => (
                  <div key={title}>
                    <Icon
                      className="h-5 w-5 text-orange"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <h3 className="mt-3 text-sm font-semibold text-white">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-5 text-white/75">{copy}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/75">
                  Designed for
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {audiences.map((audience) => (
                    <li
                      key={audience}
                      className="rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-white/90"
                    >
                      {audience}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-7 flex gap-3 rounded-xl border border-white/12 bg-white/[0.04] p-4 text-xs leading-5 text-white/80">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                  aria-hidden="true"
                />
                <p>
                  A thermal survey does not include opening up finishes,
                  repairs, moisture testing or certification unless those
                  services are separately agreed in writing.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
