"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Bath,
  Building2,
  Check,
  CloudRain,
  Droplets,
  House,
  Layers,
  X,
} from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { TiltCard3D } from "@/components/Scroll3D";
import SectionHeading from "@/components/SectionHeading";
import {
  getServiceById,
  servicesData,
  type ServiceIconName,
  type ServiceId,
} from "@/data/services";

const iconMap: Record<ServiceIconName, LucideIcon> = {
  Droplets,
  Layers,
  CloudRain,
  Bath,
  House,
  Building2,
};

const serviceCategories = [
  { id: "all", label: "All surveys" },
  { id: "moisture", label: "Moisture & leaks" },
  { id: "property", label: "Property surveys" },
] as const;

type ServiceCategory = (typeof serviceCategories)[number]["id"];

const moistureIds = new Set<ServiceId>([
  "water-leakage",
  "wall-dampness",
  "ceiling-moisture",
  "bathroom-moisture",
]);

export default function ServicesSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("all");
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId | null>(
    null
  );

  const visibleServices = servicesData.filter((service) => {
    if (activeCategory === "moisture") return moistureIds.has(service.id);
    if (activeCategory === "property") return !moistureIds.has(service.id);
    return true;
  });
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const selectedService = selectedServiceId
    ? getServiceById(selectedServiceId)
    : undefined;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedService) {
      if (!dialog.open) dialog.showModal();
      window.setTimeout(() => closeButtonRef.current?.focus(), 50);
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedService]);

  const closeDialog = () => setSelectedServiceId(null);

  const handleBackdropClick = (
    event: MouseEvent<HTMLDialogElement>
  ) => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const rect = dialog.getBoundingClientRect();
    const clickedOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (clickedOutside) closeDialog();
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 bg-[#060911]/60 py-24 text-white backdrop-blur-[2px] sm:py-28 lg:py-32"
    >
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="03 — Survey types"
              titleId="services-heading"
              title="Start with the concern, not the camera."
              tone="dark"
              description="Each survey has a defined purpose and a clear limit. Choose the closest match and review the scope before getting in touch."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-xs border-l border-orange pl-4 text-sm leading-6 text-white/80">
              Thermal imaging observes surface temperature. It cannot confirm
              moisture, structure or the source of a problem on its own.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter survey types"
            className="inline-flex flex-wrap gap-1 rounded-full border border-white/15 bg-white/[0.04] p-1 backdrop-blur-xl"
          >
            {serviceCategories.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className="relative rounded-full px-4 py-2 text-xs font-semibold transition-colors"
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="service-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  ) : null}
                  <span
                    className={`relative z-10 ${
                      isSelected ? "text-[#060911]" : "text-white/80 hover:text-white"
                    }`}
                  >
                    {category.label}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-xs font-medium text-white/80">
            Showing {visibleServices.length} of {servicesData.length} survey scopes
          </p>
        </div>

        <motion.div
          layout={!prefersReducedMotion}
          className="mt-10 grid gap-6 md:grid-cols-2"
        >
          <AnimatePresence initial={false} mode="popLayout">
            {visibleServices.map(
              (
                {
                  id,
                  title,
                  summary,
                  iconName,
                },
                index
              ) => {
                const Icon = iconMap[iconName];
                return (
                  <motion.div
                    key={id}
                    layout={!prefersReducedMotion}
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
                    transition={{
                      duration: 0.4,
                      delay: (index % 2) * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={index % 2 === 1 ? "md:mt-10" : undefined}
                  >
                    <TiltCard3D maxTilt={5} className="h-full rounded-2xl">
                      <motion.article
                        initial={prefersReducedMotion ? false : { rotateX: 10 }}
                        whileInView={{ rotateX: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        style={prefersReducedMotion ? undefined : { transformPerspective: 1000 }}
                        className="group flex h-full flex-col rounded-2xl border border-white/12 bg-[#0B1220]/75 p-7 backdrop-blur-xl transition-[border-color,background-color,border-radius] duration-500 hover:rounded-[2rem] hover:border-orange/50 hover:bg-[#0F192D]/85 sm:p-9"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.06] text-orange transition-colors duration-300 group-hover:bg-orange group-hover:text-midnight">
                            <Icon
                              className="h-5 w-5 transition-transform duration-300 motion-safe:group-hover:scale-110"
                              strokeWidth={1.8}
                              aria-hidden="true"
                            />
                          </span>
                          <span
                            className="font-heading text-xs font-semibold tracking-[0.18em] text-white/75"
                            aria-hidden="true"
                          >
                            0{index + 1}
                          </span>
                        </div>
                        <h3 className="mt-8 text-2xl font-semibold leading-snug tracking-tight text-white">
                          {title}
                        </h3>
                        <p className="mt-3 flex-1 text-sm leading-6 text-white/80">
                          {summary}
                        </p>
                        <button
                          type="button"
                          onClick={() => setSelectedServiceId(id)}
                          aria-haspopup="dialog"
                          className="mt-8 inline-flex min-h-10 items-center gap-2 self-start rounded-full border border-white/20 bg-white/[0.05] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-orange hover:bg-orange hover:text-midnight"
                        >
                          View scope and limits
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </button>
                      </motion.article>
                    </TiltCard3D>
                  </motion.div>
                );
              }
            )}
          </AnimatePresence>
        </motion.div>

        <Reveal className="mt-10">
          <div className="flex flex-col gap-4 rounded-2xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="text-sm leading-6 text-white/80">
              <span className="font-semibold text-white">Not sure where to start?</span>{" "}
              Describe what you are seeing and the most relevant survey can be
              agreed before anything is booked.
            </p>
            <Link
              href="/#contact"
              className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#060911] transition-colors hover:bg-orange hover:text-midnight"
            >
              Send an enquiry
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </Container>

      <dialog
        ref={dialogRef}
        aria-labelledby="service-dialog-title"
        onClose={() => setSelectedServiceId(null)}
        onClick={handleBackdropClick}
        className="m-auto max-h-[88dvh] w-[min(42rem,calc(100vw-2rem))] overflow-y-auto rounded-xl border border-line bg-white p-0 text-ink shadow-2xl"
      >
        {selectedService ? (
          <div className="relative">
            <div className="thermal-spectrum-bar h-1 w-full" aria-hidden="true" />
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-mist text-blue">
                    {(() => {
                      const Icon = iconMap[selectedService.iconName];
                      return (
                        <Icon
                          className="h-5 w-5"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      );
                    })()}
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-blue">
                      Survey scope
                    </p>
                    <h2
                      id="service-dialog-title"
                      className="mt-1 font-heading text-2xl font-semibold leading-tight text-navy"
                    >
                      {selectedService.title}
                    </h2>
                  </div>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeDialog}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-line text-slate transition-colors hover:border-navy/30 hover:text-navy"
                  aria-label="Close survey details"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-6 text-sm leading-7 text-slate">
                {selectedService.detail}
              </p>

              <div className="mt-6 border-t border-line pt-6">
                <h3 className="text-sm font-semibold text-navy">
                  What this survey may help with
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {selectedService.mayHelpWith.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-6 text-slate"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-blue"
                        strokeWidth={2.4}
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-lg border border-orange/30 bg-orange/[0.06] p-4">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-navy">
                  <AlertCircle
                    className="h-4 w-4 text-orange"
                    aria-hidden="true"
                  />
                  Important limitation
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate">
                  {selectedService.limitations}
                </p>
              </div>

              <div className="mt-6">
                <h3 className="text-sm font-semibold text-navy">
                  A sensible next step
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate">
                  {selectedService.nextStep}
                </p>
              </div>

              <div className="mt-7 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xs text-xs leading-5 text-slate">
                  Scope, access and any limitations are confirmed before a
                  survey is booked.
                </p>
                <Link
                  href="/#contact"
                  onClick={() => {
                    window.dispatchEvent(
                      new CustomEvent("thermoscan:select-service", {
                        detail: selectedService.id,
                      })
                    );
                    closeDialog();
                  }}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-orange px-5 py-3 text-sm font-semibold text-midnight transition-colors hover:bg-orange/90"
                >
                  Discuss this survey
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <span className="sr-only">No survey selected.</span>
        )}
      </dialog>
    </section>
  );
}
