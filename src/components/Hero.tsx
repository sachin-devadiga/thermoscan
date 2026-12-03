"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Container from "@/components/Container";
import Magnetic from "@/components/Magnetic";
import Reveal from "@/components/Reveal";
import { TiltCard3D } from "@/components/Scroll3D";
import { notIncluded as notIncludedReasons, reasons as whyChooseReasons } from "@/components/WhyChooseUs";
import { faqsData } from "@/data/faqs";
import { servicesData } from "@/data/services";
import { videosData } from "@/data/videos";

const heroShowcaseSlides = [
  {
    id: "inspection",
    label: "On-site",
    src: "/images/hero-inspection.jpg",
    alt: "Illustrative stock photograph of a hard-hatted surveyor inspecting a ceiling inside a home",
    caption: "Licensed stock photography. Illustrative only.",
  },
  {
    id: "thermal",
    label: "Thermal",
    src: "/images/gallery-thermal-display.jpg",
    alt: "Illustrative stock photograph of a thermal camera display showing heat patterns",
    caption: "Illustrative thermal display showing surface temperature gradients.",
  },
  {
    id: "envelope",
    label: "Envelope",
    src: "/images/gallery-thermal-facade.jpg",
    alt: "Openly licensed thermal reference image showing warm and cool areas on a structure",
    caption: "Openly licensed reference thermogram by Jim D'Aloisio.",
  },
] as const;

export interface HeroStatic {
  serviceCards: number;
  surveySteps: number;
  surveyTypes: number;
  whyTips: number;
  notIncluded: number;
  faqs: number;
  youtubeVideos: number;
}

export const heroStats: HeroStatic = {
  serviceCards: servicesData.length,
  surveySteps: 4,
  surveyTypes: servicesData.length,
  whyTips: whyChooseReasons.length,
  notIncluded: notIncludedReasons.length,
  faqs: faqsData.length,
  youtubeVideos: videosData.length,
};

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isShowcasePaused, setIsShowcasePaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || isShowcasePaused) return;
    const timer = window.setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % heroShowcaseSlides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isShowcasePaused]);

  const activeSlide = heroShowcaseSlides[activeSlideIndex];
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });
  const cardRotateX = useTransform(smoothScroll, [0, 1], [0, 10]);
  const cardRotateY = useTransform(smoothScroll, [0, 1], [0, -8]);
  const cardY = useTransform(smoothScroll, [0, 1], [0, 40]);

  const heroTitle = "See the conditions behind the surface.";
  const words = heroTitle.split(" ");
  const headlineClass =
    "max-w-3xl text-[clamp(2.75rem,6.4vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-white";

  const headline = prefersReducedMotion ? (
    <h1 id="hero-heading" className={headlineClass}>
      {heroTitle}
    </h1>
  ) : (
    <h1
      id="hero-heading"
      className={headlineClass}
      style={{ perspective: "1100px" }}
      aria-label={heroTitle}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`} aria-hidden="true">
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, y: 28, rotateX: 38 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{
              delay: 0.05 + index * 0.06,
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </h1>
  );

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-between overflow-hidden bg-transparent text-white"
    >
      <Container className="relative flex flex-1 flex-col justify-between pb-10 pt-10 sm:pt-14 lg:pt-16">
        <div className="grid items-end gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10">
          <div className="lg:pb-4">
            <Reveal>
              <p className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85 backdrop-blur-md">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="relative h-2 w-2 rounded-full animate-[thermal-core-pulse_2.4s_ease-in-out_infinite] bg-orange" />
                </span>
                Residential &amp; commercial thermal surveys
              </p>
            </Reveal>

            <Reveal delay={0.05}>{headline}</Reveal>

            <Reveal delay={0.1}>
              <p className="mt-7 max-w-xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
                Non-contact thermal imaging for homes, apartments and commercial
                buildings. We document temperature patterns, separate observations
                from assumptions, and make the limits of the survey clear.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Magnetic strength={0.24}>
                  <motion.a
                    href="/#contact"
                    className="group relative inline-flex min-h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#060911] shadow-[0_14px_34px_-12px_rgba(255,255,255,0.4)] transition-colors duration-300 hover:bg-orange hover:text-midnight focus-visible:outline-white sm:w-auto"
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  >
                    <span>Request a survey</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </motion.a>
                </Magnetic>
                <Magnetic strength={0.2}>
                  <motion.a
                    href="/#services"
                    className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition-colors duration-300 hover:border-orange/60 hover:bg-white/[0.12] focus-visible:outline-white sm:w-auto"
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  >
                    <span>Explore survey types</span>
                    <ArrowDown
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </motion.a>
                </Magnetic>
              </div>
            </Reveal>
          </div>

          {/* Compact floating showcase capsule leaving open viewport room for the live 3D WebGL sculpture */}
          <Reveal delay={0.14} className="lg:justify-self-end">
            <div
              style={prefersReducedMotion ? undefined : { perspective: "1200px" }}
              className="mx-auto w-full max-w-[330px]"
            >
              <TiltCard3D maxTilt={6} perspective={1100} className="rounded-2xl">
                <motion.figure
                  style={
                    prefersReducedMotion
                      ? undefined
                      : {
                          rotateX: cardRotateX,
                          rotateY: cardRotateY,
                          y: cardY,
                          transformStyle: "preserve-3d",
                        }
                  }
                  onMouseEnter={() => setIsShowcasePaused(true)}
                  onMouseLeave={() => setIsShowcasePaused(false)}
                  className="group relative overflow-hidden rounded-2xl border border-white/15 bg-[#090F1D]/75 p-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-midnight">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeSlide.id}
                        initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.06 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={activeSlide.src}
                          alt={activeSlide.alt}
                          fill
                          priority
                          sizes="(min-width: 1024px) 330px, 90vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      </motion.div>
                    </AnimatePresence>
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-transparent to-transparent"
                    />
                    {!prefersReducedMotion ? (
                      <div aria-hidden="true" className="thermal-scan-line" />
                    ) : null}
                    <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-midnight/75 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/85 backdrop-blur-sm">
                      Illustrative
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div
                      role="tablist"
                      aria-label="Hero visual reference view"
                      className="inline-flex rounded-full border border-white/10 bg-white/[0.04] p-0.5"
                    >
                      {heroShowcaseSlides.map((slide, index) => {
                        const isSelected = index === activeSlideIndex;
                        return (
                          <button
                            key={slide.id}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            onClick={() => setActiveSlideIndex(index)}
                            className="relative rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider transition-colors"
                          >
                            {isSelected ? (
                              <motion.span
                                layoutId="hero-showcase-pill"
                                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                                className="absolute inset-0 rounded-full bg-orange"
                              />
                            ) : null}
                            <span
                              className={`relative z-10 ${
                                isSelected ? "text-midnight" : "text-white/75 hover:text-white"
                              }`}
                            >
                              {slide.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <figcaption className="mt-2.5 text-[11px] leading-4 text-white/75">
                    {activeSlide.caption}
                  </figcaption>
                </motion.figure>
              </TiltCard3D>
            </div>
          </Reveal>
        </div>

        {/* Bottom Lusion-style bar: scroll cue + live interactive metadata */}
        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/#why-it-matters"
            className="group inline-flex w-fit items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/85 backdrop-blur-md transition-colors hover:border-orange/60 hover:text-white"
          >
            <span>+ Scroll to explore</span>
            <ArrowDown
              className="h-3.5 w-3.5 text-orange transition-transform duration-300 motion-safe:animate-bounce"
              aria-hidden="true"
            />
          </Link>

          <ul className="flex flex-wrap items-center gap-3 text-xs text-white/80">
            {[
              { label: "Survey scopes", value: heroStats.serviceCards },
              { label: "Process steps", value: heroStats.surveySteps },
              { label: "Documentation", value: "IR + Visual" },
            ].map((stat) => (
              <li
                key={stat.label}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md"
              >
                <span className="font-heading font-bold text-orange">{stat.value}</span>
                <span className="uppercase tracking-[0.12em] text-white/75">
                  {stat.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
