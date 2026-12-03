"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Play } from "lucide-react";
import { TiltCard3D } from "@/components/Scroll3D";
import type { VideoItem } from "@/data/videos";

interface VideoCardProps {
  video: VideoItem;
}

export default function VideoCard({ video }: VideoCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isPlaying) {
      iframeRef.current?.focus();
    }
  }, [isPlaying]);

  return (
    <TiltCard3D maxTilt={isPlaying ? 0 : 5} glare={!isPlaying} className="h-full rounded-xl">
      <motion.figure
        whileHover={
          !isPlaying && !prefersReducedMotion ? { y: -6 } : undefined
        }
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-navy shadow-float"
      >
      <div className="relative aspect-[9/16] overflow-hidden bg-black">
        {isPlaying ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0"
          >
            {!isLoaded ? (
              <span className="absolute inset-0 flex items-center justify-center bg-midnight text-xs font-medium text-white/60">
                Loading video…
              </span>
            ) : null}
            <iframe
              ref={iframeRef}
              src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              onLoad={() => setIsLoaded(true)}
              className="absolute inset-0 h-full w-full"
            />
          </motion.div>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              aria-label={`Play video: ${video.title} (loads YouTube)`}
              className="absolute inset-0 flex h-full w-full items-end justify-center overflow-hidden text-left"
            >
              <Image
                src={video.thumbnail}
                alt={video.thumbnailAlt}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/10 to-midnight/20"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 ring-1 ring-inset ring-white/10"
              />
              <span className="relative mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-orange text-midnight shadow-float transition-transform duration-300 group-hover:scale-105">
                {!prefersReducedMotion ? (
                  <motion.span
                    aria-hidden="true"
                    animate={{ scale: [1, 1.35], opacity: [0.55, 0] }}
                    transition={{
                      duration: 2.4,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                    className="absolute inset-0 rounded-full border border-orange/70"
                  />
                ) : null}
                <Play
                  className="relative ml-0.5 h-6 w-6 fill-current"
                  aria-hidden="true"
                />
              </span>
            </button>
            <span className="pointer-events-none absolute left-4 top-4 rounded-sm border border-white/20 bg-midnight/70 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/75 backdrop-blur-sm">
              ThermoScan video
            </span>
          </>
        )}
      </div>

      <figcaption className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-base font-semibold text-white">
          {video.title}
        </h3>
        <p className="mt-2 text-xs leading-5 text-white/75">
          {video.description}
        </p>
        <a
          href={video.watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-1.5 pt-3 text-xs font-semibold text-white/75 transition-colors hover:text-white"
        >
          Watch on YouTube
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </figcaption>
      </motion.figure>
    </TiltCard3D>
  );
}
