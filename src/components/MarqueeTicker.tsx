"use client";

import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const defaultItems = [
  "Non-contact thermal screening",
  "Moisture & concealed leak surveys",
  "Visual + infrared documentation",
  "Residential & commercial scopes",
  "Plain-language observations",
  "Clearly stated limitations",
];

interface MarqueeTickerProps {
  items?: string[];
  tone?: "dark" | "navy";
  className?: string;
}

export default function MarqueeTicker({
  items = defaultItems,
  tone = "dark",
  className,
}: MarqueeTickerProps) {
  const prefersReducedMotion = useReducedMotion();
  const isNavy = tone === "navy";

  const renderTrack = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-8 pr-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85"
    >
      {items.map((item) => (
        <li key={item} className="flex shrink-0 items-center gap-8 whitespace-nowrap">
          <span>{item}</span>
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-orange"
          />
        </li>
      ))}
    </ul>
  );

  if (prefersReducedMotion) {
    return (
      <div
        className={cn(
          "relative overflow-hidden border-y py-3.5 backdrop-blur-md",
          isNavy
            ? "border-white/12 bg-white/[0.05] text-white"
            : "border-white/10 bg-[#060911]/85 text-white",
          className
        )}
      >
        {isNavy ? (
          <div
            aria-hidden="true"
            className="thermal-spectrum-bar absolute inset-x-0 top-0 h-[2px]"
          />
        ) : null}
        <div className="mx-auto flex max-w-content flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5">
          {renderTrack(false)}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "group relative overflow-hidden border-y py-3.5 select-none backdrop-blur-md",
        isNavy
          ? "border-white/12 bg-white/[0.05] text-white"
          : "border-white/10 bg-[#060911]/85 text-white",
        className
      )}
    >
      {isNavy ? (
        <div
          aria-hidden="true"
          className="thermal-spectrum-bar absolute inset-x-0 top-0 h-[2px]"
        />
      ) : null}
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {renderTrack(false)}
        {renderTrack(true)}
      </div>
    </div>
  );
}
