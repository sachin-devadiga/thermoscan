import Link from "next/link";
import {
  ArrowUpRight,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
} from "lucide-react";
import BrandMark from "@/components/BrandMark";
import BackToTopButton from "@/components/BackToTopButton";
import Container from "@/components/Container";
import Magnetic from "@/components/Magnetic";
import { businessConfig } from "@/data/business";
import { servicesData } from "@/data/services";

const exploreLinks = [
  { label: "About the service", href: "/#about" },
  { label: "Survey types", href: "/#services" },
  { label: "How it works", href: "/#process" },
  { label: "Visual reference", href: "/#gallery" },
  { label: "Common questions", href: "/#faq" },
  { label: "Request a survey", href: "/#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#05080F]/95 text-white backdrop-blur-xl">
      <Container>
        <div className="grid gap-10 border-b border-white/10 py-14 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.9fr_1fr] lg:gap-12 lg:py-16">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-3"
            >
              <BrandMark inverse />
              <span>
                <span className="block font-heading text-base font-semibold text-white">
                  {businessConfig.companyName}
                </span>
                <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.16em] text-white/70">
                  {businessConfig.descriptor}
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/75">
              {businessConfig.description}
            </p>
            <p className="mt-5 max-w-sm text-xs leading-5 text-white/75">
              Thermal imaging is a screening tool. Findings should be verified
              with appropriate testing or a qualified professional before repair
              decisions are made.
            </p>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">
              Survey types
            </h2>
            <ul className="mt-4 space-y-2.5">
              {servicesData.map((service) => (
                <li key={service.id}>
                  <Link
                    href="/#services"
                    className="text-sm leading-5 text-white/75 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">
              Contact
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                  aria-hidden="true"
                />
                {businessConfig.phone ? (
                  <a
                    href={businessConfig.phone.href}
                    className="break-words text-white/70 transition-colors hover:text-white"
                  >
                    {businessConfig.phone.display}
                  </a>
                ) : (
                  <span className="text-white/65">
                    {businessConfig.contactPlaceholders.phone}
                  </span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                  aria-hidden="true"
                />
                {businessConfig.email ? (
                  <a
                    href={businessConfig.email.href}
                    className="break-words text-white/70 transition-colors hover:text-white"
                  >
                    {businessConfig.email.display}
                  </a>
                ) : (
                  <span className="text-white/65">
                    {businessConfig.contactPlaceholders.email}
                  </span>
                )}
              </li>
              {businessConfig.whatsapp ? (
                <li className="flex items-start gap-2.5">
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                    aria-hidden="true"
                  />
                  <a
                    href={businessConfig.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    WhatsApp
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ) : null}
              {businessConfig.serviceArea || businessConfig.address ? (
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                    aria-hidden="true"
                  />
                  <span className="whitespace-pre-line break-words text-white/65">
                    {[businessConfig.serviceArea, businessConfig.address]
                      .filter(Boolean)
                      .join("\n")}
                  </span>
                </li>
              ) : null}
            </ul>
            <Link
              href="/#contact"
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-white/75 transition-colors hover:text-white"
            >
              Send an enquiry
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            {businessConfig.socialLinks.length > 0 ? (
              <div className="mt-5 border-t border-white/10 pt-4">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">
                  Follow
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {businessConfig.socialLinks.map((social) => {
                    const Icon =
                      social.label === "Instagram" ? Instagram : Youtube;

                    return (
                      <li key={social.href}>
                        <Magnetic strength={0.18}>
                          <a
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-2 text-xs font-medium text-white/80 transition-colors duration-300 hover:border-orange/50 hover:text-white"
                          >
                            <Icon
                              className="h-3.5 w-3.5 text-orange"
                              aria-hidden="true"
                            />
                            {social.label}
                            <span className="sr-only">
                              {" "}
                              {social.handle} (opens in a new tab)
                            </span>
                          </a>
                        </Magnetic>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-4 py-6 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {businessConfig.companyName}. All rights reserved.
          </p>
          <nav aria-label="Legal and credits">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <li>
                <Link
                  href="/privacy"
                  className="transition-colors hover:text-white motion-safe:hover:translate-x-0.5"
                >
                  Privacy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="transition-colors hover:text-white motion-safe:hover:translate-x-0.5"
                >
                  Terms
                </Link>
              </li>
              <li>
                <Link
                  href="/image-credits"
                  className="transition-colors hover:text-white motion-safe:hover:translate-x-0.5"
                >
                  Image credits
                </Link>
              </li>
            </ul>
          </nav>
          <BackToTopButton />
        </div>

        <div
          aria-hidden="true"
          className="overflow-hidden border-t border-white/5 pb-4 pt-6 select-none"
        >
          <svg
            viewBox="0 0 1200 175"
            className="h-auto w-full"
            role="presentation"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="footer-wordmark-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
                <stop offset="55%" stopColor="#F47B35" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.16" />
              </linearGradient>
            </defs>
            <text
              x="50%"
              y="145"
              textAnchor="middle"
              fill="rgba(255,255,255,0.035)"
              stroke="url(#footer-wordmark-grad)"
              strokeWidth="1.5"
              className="font-heading text-[152px] font-bold uppercase tracking-[-0.04em]"
            >
              {businessConfig.companyName}
            </text>
          </svg>
        </div>
      </Container>
    </footer>
  );
}
