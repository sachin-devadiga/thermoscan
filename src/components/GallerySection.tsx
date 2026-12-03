"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Info,
  Youtube,
} from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import {
  KineticScrubBand,
  Scroll3D,
  ScrollParallaxColumn,
  TiltCard3D,
  Velocity3DWrapper,
} from "@/components/Scroll3D";
import SectionHeading from "@/components/SectionHeading";
import VideoCard from "@/components/VideoCard";
import { businessConfig } from "@/data/business";
import { galleryItems } from "@/data/gallery";
import { videosData } from "@/data/videos";
import { cn } from "@/lib/utils";

const imageSizes = [
  "(min-width: 1024px) 42vw, (min-width: 640px) 80vw, 92vw",
  "(min-width: 1024px) 58vw, (min-width: 640px) 92vw, 92vw",
  "(min-width: 1024px) 25vw, (min-width: 768px) 46vw, 92vw",
  "(min-width: 1024px) 25vw, (min-width: 768px) 46vw, 92vw",
  "(min-width: 1024px) 25vw, (min-width: 768px) 46vw, 92vw",
  "(min-width: 1024px) 25vw, (min-width: 768px) 46vw, 92vw",
];

export default function GallerySection() {
  const prefersReducedMotion = useReducedMotion();
  const [viewMode, setViewMode] = useState<"grid" | "strip">("grid");
  const stripRef = useRef<HTMLDivElement>(null);

  const scrollStrip = (direction: "prev" | "next") => {
    const container = stripRef.current;
    if (!container) return;
    const distance = Math.max(320, container.clientWidth * 0.72);
    container.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="scroll-mt-24 border-y border-white/10 bg-[#060911]/75 py-24 text-white backdrop-blur-sm sm:py-28 lg:py-32"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1fr_0.82fr] lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="06 — Visual reference"
              titleId="gallery-heading"
              title="What thermal imaging can look like."
              description="Thermal images record surface temperature, not a verdict. The photographs below are illustrative, while the short videos are published by ThermoScan and show the equipment in use. None of them is presented as proof of a defect."
              tone="dark"
            />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="border-l border-orange/70 pl-4 text-sm leading-6 text-white/65">
              <div className="flex items-center gap-2 text-white/85">
                <Info className="h-4 w-4 text-orange" aria-hidden="true" />
                <span className="font-semibold">Imagery notice</span>
              </div>
              <p className="mt-2">
                Photographs are licensed stock photography or openly licensed
                reference thermography. Videos are from the ThermoScan YouTube
                channel.{" "}
                <Link
                  href="/image-credits"
                  className="underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
                >
                  View credits
                </Link>
                .
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Gallery layout"
            className="inline-flex rounded-full border border-white/15 bg-navy p-1"
          >
            {[
              { id: "grid" as const, label: "Editorial grid" },
              { id: "strip" as const, label: "Showcase strip" },
            ].map((mode) => {
              const isSelected = viewMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setViewMode(mode.id)}
                  className="relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors"
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="gallery-view-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-orange"
                    />
                  ) : null}
                  <span
                    className={`relative z-10 ${
                      isSelected ? "text-midnight" : "text-white/75 hover:text-white"
                    }`}
                  >
                    {mode.label}
                  </span>
                </button>
              );
            })}
          </div>

          {viewMode === "strip" ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollStrip("prev")}
                aria-label="Previous gallery item"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-navy text-white transition-colors hover:border-orange hover:text-orange"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollStrip("next")}
                aria-label="Next gallery item"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-navy text-white transition-colors hover:border-orange hover:text-orange"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>

        {viewMode === "strip" ? (
          <div
            ref={stripRef}
            className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {galleryItems.map((item, index) => (
              <div
                key={item.src}
                className="w-[84vw] shrink-0 snap-start sm:w-[46vw] lg:w-[31vw]"
              >
                <TiltCard3D maxTilt={5} className="rounded-xl">
                  <figure className="group relative min-h-[380px] overflow-hidden rounded-xl bg-navy shadow-float">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 85vw"
                      className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/15 to-transparent"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-block rounded-sm border border-white/20 bg-midnight/65 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/80 backdrop-blur-sm">
                          Illustrative
                        </span>
                        <span className="font-heading text-[11px] font-semibold tracking-[0.14em] text-orange">
                          0{index + 1}
                        </span>
                      </div>
                      <h3 className="mt-3 text-base font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-white/65">
                        {item.description}
                      </p>
                    </figcaption>
                  </figure>
                </TiltCard3D>
              </div>
            ))}
          </div>
        ) : (
          <>
            <Reveal className="mt-6">
              <Scroll3D rotateXRange={[6, 0, -3]} yRange={[24, 0, -16]}>
                <div className="grid gap-4 lg:grid-cols-12">
                  {galleryItems.slice(0, 2).map((item, index) => (
                    <ScrollParallaxColumn
                      key={item.src}
                      offset={index === 0 ? 14 : -14}
                      className={cn(index === 0 ? "lg:col-span-5" : "lg:col-span-7")}
                    >
                      <TiltCard3D maxTilt={4} className="rounded-xl">
                        <figure className="group relative min-h-[320px] overflow-hidden rounded-xl bg-navy transition-[border-radius] duration-500 hover:rounded-2xl sm:min-h-[400px] lg:min-h-[500px]">
                        <Image
                          src={item.src}
                          alt={item.alt}
                          fill
                          sizes={imageSizes[index]}
                          className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/15 to-transparent"
                        />
                        <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                          <span className="inline-block rounded-sm border border-white/20 bg-midnight/60 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/75 backdrop-blur-sm">
                            Illustrative
                          </span>
                          <h3 className="mt-3 text-base font-semibold text-white">
                            {item.title}
                          </h3>
                          <p className="mt-1 max-w-md text-xs leading-5 text-white/65">
                            {item.description}
                          </p>
                        </figcaption>
                      </figure>
                    </TiltCard3D>
                    </ScrollParallaxColumn>
                  ))}
                </div>
              </Scroll3D>
            </Reveal>

            <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {galleryItems.slice(2).map((item, index) => (
                <Reveal key={item.src} delay={index * 0.05}>
                  <TiltCard3D maxTilt={5} className="rounded-xl">
                    <figure className="group relative min-h-[280px] overflow-hidden rounded-xl bg-navy sm:min-h-[320px]">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes={imageSizes[index + 2]}
                        className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/10 to-transparent"
                      />
                      <figcaption className="absolute inset-x-0 bottom-0 p-5">
                        <span className="inline-block rounded-sm border border-white/20 bg-midnight/60 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/75 backdrop-blur-sm">
                          Illustrative
                        </span>
                        <h3 className="mt-3 text-sm font-semibold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-5 text-white/75">
                          {item.description}
                        </p>
                      </figcaption>
                    </figure>
                  </TiltCard3D>
                </Reveal>
              ))}
            </div>
          </>
        )}

        <div className="mt-16 border-t border-white/10 pt-8">
          <KineticScrubBand
            text="DETECT · ANALYSE · PROTECT · OBSERVE"
            className="mb-6 border-b border-white/10"
          />
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.17em] text-orange">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-60 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-orange" />
                  </span>
                  Video library
                </p>
                <h3 className="mt-3 font-heading text-2xl font-semibold text-white sm:text-3xl">
                  See the equipment in use.
                </h3>
                <p className="mt-3 text-sm leading-6 text-white/75">
                  Three short clips from the ThermoScan YouTube channel. Videos
                  load from YouTube only after you press play.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {businessConfig.socialLinks.map((social) => {
                  const Icon =
                    social.label === "Instagram" ? Instagram : Youtube;

                  return (
                    <a
                      key={social.href}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-white/15 px-3.5 py-2.5 text-xs font-semibold text-white/75 transition-colors hover:border-white/30 hover:text-white"
                    >
                      <Icon className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
                      {social.label}
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      <span className="sr-only">
                        {" "}
                        {social.handle} (opens in a new tab)
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Velocity3DWrapper>
            <div className="mx-auto mt-8 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {videosData.map((video, index) => (
                <Reveal key={video.id} delay={index * 0.06} className="h-full">
                  <VideoCard video={video} />
                </Reveal>
              ))}
            </div>
          </Velocity3DWrapper>
        </div>

        <Reveal className="mt-8">
          <div className="flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-xs leading-5 text-white/70">
              Thermal appearances vary with camera settings, weather and
              materials. A colourful image is not evidence of a defect.
            </p>
            <Link
              href="/image-credits"
              className="inline-flex items-center gap-2 text-xs font-semibold text-white/75 transition-colors hover:text-white"
            >
              Image and licence details
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
