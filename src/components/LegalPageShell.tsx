import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Container from "@/components/Container";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";

interface LegalPageShellProps {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
}

export default function LegalPageShell({
  eyebrow,
  title,
  intro,
  children,
}: LegalPageShellProps) {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <section className="bg-navy py-14 text-white sm:py-20">
          <Container>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-white/60 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to the website
            </Link>
            <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">
              {eyebrow}
            </p>
            <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-[1.1] text-white sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">
              {intro}
            </p>
          </Container>
        </section>
        <section className="bg-white py-14 sm:py-20">
          <Container className="max-w-3xl">{children}</Container>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
