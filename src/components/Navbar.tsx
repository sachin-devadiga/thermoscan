"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import Container from "@/components/Container";
import Magnetic from "@/components/Magnetic";
import SoundToggle from "@/components/SoundToggle";
import { businessConfig } from "@/data/business";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "About", href: "/#about", section: "about" },
  { label: "Services", href: "/#services", section: "services" },
  { label: "Process", href: "/#process", section: "process" },
  { label: "Gallery", href: "/#gallery", section: "gallery" },
  { label: "FAQ", href: "/#faq", section: "faq" },
  { label: "Contact", href: "/#contact", section: "contact" },
] as const;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const pathname = usePathname();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = navigation
      .map(({ section }) => document.getElementById(section))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio ||
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -62% 0px", threshold: [0, 0.2, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        closeButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      firstMobileLinkRef.current?.focus();
    }, 80);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 text-white transition-colors duration-300",
        isScrolled
          ? "border-b border-white/10 bg-[#060911]/75 shadow-[0_18px_38px_-12px_rgba(6,9,17,0.55)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      {!prefersReducedMotion ? (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
          className="thermal-spectrum-bar pointer-events-none absolute inset-x-0 bottom-0 h-[2px]"
        />
      ) : null}
      <Container>
        <div className="flex h-[4.5rem] items-center justify-between gap-4">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="flex min-w-0 items-center gap-3 rounded-md py-1"
          >
            <BrandMark inverse priority />
            <span className="min-w-0">
              <span className="block truncate font-heading text-[15px] font-semibold leading-tight text-white sm:text-base">
                {businessConfig.companyName}
              </span>
              <span className="mt-0.5 hidden text-[10px] font-medium uppercase tracking-[0.17em] text-white/55 sm:block">
                {businessConfig.descriptor}
              </span>
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-2 py-1 backdrop-blur-xl lg:flex"
          >
            {navigation.map((item) => {
              const isActive = activeSection === item.section;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "rounded px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "text-white"
                      : "text-white/65 hover:text-white"
                  )}
                >
                  {isActive ? (
                    <span className="relative inline-block pb-0.5">
                      {item.label}
                      {prefersReducedMotion ? (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-px bg-orange"
                        />
                      ) : (
                        <motion.span
                          layoutId="navbar-active-underline"
                          aria-hidden="true"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-x-0 bottom-0 h-px bg-orange"
                        />
                      )}
                    </span>
                  ) : (
                    <span className="border-b border-transparent pb-0.5">
                      {item.label}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <SoundToggle />
            {businessConfig.phone ? (
              <a
                href={businessConfig.phone.href}
                className="inline-flex items-center gap-2 rounded px-2 py-2 text-sm font-medium text-white/75 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
                <span>
                  <span className="sr-only">Call </span>
                  {businessConfig.phone.display}
                </span>
              </a>
            ) : null}
            <Magnetic strength={0.2}>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#060911] transition-colors hover:bg-orange hover:text-midnight focus-visible:outline-white"
              >
                Request a survey
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Magnetic>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 text-white transition-colors hover:border-white/35 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      <AnimatePresence initial={false}>
        {menuOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={
              prefersReducedMotion ? false : { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }
            }
            transition={{ duration: 0.42, ease: [0.77, 0, 0.175, 1] }}
            className="absolute inset-x-0 top-full min-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-white/10 bg-[#060D17]/98 shadow-float backdrop-blur-2xl lg:hidden"
          >
            <Container className="py-7">
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-orange">
                Navigation // ThermoScan
              </p>
              <nav aria-label="Mobile navigation" className="grid gap-1.5">
                {navigation.map((item, index) => (
                  <Link
                    key={item.label}
                    ref={index === 0 ? firstMobileLinkRef : undefined}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={
                      activeSection === item.section ? "location" : undefined
                    }
                    className={cn(
                      "group flex items-center justify-between rounded-lg border px-4 py-3.5 font-heading text-xl font-semibold tracking-tight transition-colors",
                      activeSection === item.section
                        ? "border-orange/40 bg-white/10 text-white"
                        : "border-white/5 bg-white/[0.02] text-white/80 hover:border-white/15 hover:bg-white/[0.06] hover:text-white"
                    )}
                  >
                    <span className="flex items-center gap-4">
                      <span className="text-xs font-semibold tracking-[0.16em] text-orange">
                        0{index + 1}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-white/50 transition-transform group-hover:translate-x-0.5 group-hover:text-orange"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </nav>

              <div className="mt-6 grid gap-2.5 border-t border-white/10 pt-6">
                <Link
                  href="/#contact"
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-12 items-center justify-center rounded-full bg-orange px-5 py-3 text-sm font-semibold text-midnight"
                >
                  Request a survey
                </Link>
                {businessConfig.phone ? (
                  <a
                    href={businessConfig.phone.href}
                    className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-3 text-sm font-medium text-white"
                  >
                    <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
                    Call {businessConfig.phone.display}
                  </a>
                ) : null}
                {businessConfig.whatsapp ? (
                  <a
                    href={businessConfig.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-3 text-sm font-medium text-white"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-orange"
                      aria-hidden="true"
                    />
                    WhatsApp
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : null}
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
