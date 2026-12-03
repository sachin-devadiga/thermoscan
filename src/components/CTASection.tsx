"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Phone } from "lucide-react";
import Container from "@/components/Container";
import Magnetic from "@/components/Magnetic";
import Reveal from "@/components/Reveal";
import { Scroll3D } from "@/components/Scroll3D";
import { businessConfig } from "@/data/business";

export default function CTASection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="cta-heading"
      className="bg-transparent py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <Reveal>
          <Scroll3D rotateXRange={[6, 0, -3]} yRange={[20, 0, -14]}>
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0B1220]/75 text-white shadow-card backdrop-blur-xl">
            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "0% 50%" }}
              className="thermal-spectrum-bar h-1 w-full"
            />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 right-0 hidden w-[34%] border-l border-white/10 lg:block"
            >
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="absolute inset-8 border border-white/10"
              />
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="absolute inset-16 border border-white/10"
              />
              <motion.div
                initial={prefersReducedMotion ? false : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.28 }}
                style={{ transformOrigin: "bottom" }}
                className="absolute bottom-8 left-8 h-16 w-px bg-orange"
              />
            </div>
            <div className="relative z-10 grid gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end lg:p-12">
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">
                  A focused next step
                </p>
                <h2
                  id="cta-heading"
                  className="mt-3 text-3xl font-semibold leading-[1.12] text-white sm:text-4xl"
                >
                  If the concern is real, it is worth looking closer.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-white/70">
                  Describe what you are seeing, where it appears and what kind of
                  property it is. That is enough to start a sensible conversation
                  about whether a thermal survey can help.
                </p>
                <p className="mt-5 text-xs leading-5 text-white/65">
                  This is not an emergency service. If you have active flooding,
                  a gas concern or an immediate safety risk, contact the
                  appropriate emergency service or qualified tradesperson.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
                <Magnetic strength={0.22}>
                  <Link
                    href="/#contact"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-orange px-7 py-3.5 text-sm font-semibold text-midnight transition-[background-color,box-shadow,transform] duration-300 hover:bg-orange/90 motion-safe:hover:scale-[1.03] focus-visible:outline-white"
                  >
                    Request a survey
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Magnetic>
                {businessConfig.phone ? (
                  <Magnetic strength={0.18}>
                    <a
                      href={businessConfig.phone.href}
                      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-midnight/45 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-[border-color,background-color,transform,box-shadow] duration-300 hover:border-white/55 hover:bg-white/10 motion-safe:hover:scale-[1.03] focus-visible:outline-white"
                    >
                      <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
                      Call the business
                    </a>
                  </Magnetic>
                ) : null}
              </div>
            </div>
          </div>
          </Scroll3D>
        </Reveal>
      </Container>
    </section>
  );
}
