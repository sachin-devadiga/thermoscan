import Link from "next/link";
import { ArrowUpRight, ChevronDown, MessageSquareText } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { faqsData } from "@/data/faqs";

export default function FAQSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-24 bg-[#080D18]/80 py-24 text-white backdrop-blur-md sm:py-28 lg:py-32"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionHeading
                eyebrow="07 — Common questions"
                titleId="faq-heading"
                title="Straight answers, including the limitations."
                tone="dark"
                description="If something is not covered here, describe your situation in an enquiry. Thermal imaging may not be the right first step — and that is useful to know too."
              />
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-8 rounded-2xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-xl">
                <div className="flex items-center gap-2.5">
                  <MessageSquareText
                    className="h-4 w-4 text-orange"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-semibold text-white">
                    Still deciding?
                  </p>
                </div>
                <p className="mt-2 text-sm leading-6 text-white/80">
                  Share the concern and property type. The reply can confirm
                  whether a survey is suitable and what would be needed for a
                  useful visit.
                </p>
                <Link
                  href="/#contact"
                  className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-orange hover:bg-orange hover:text-midnight"
                >
                  Send an enquiry
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.06}>
            <div className="border-t border-white/12">
              {faqsData.map((faq, index) => (
                <details
                  key={faq.id}
                  className="group border-b border-white/12 transition-colors duration-200 open:bg-white/[0.04]"
                >
                  <summary className="flex cursor-pointer list-none items-start gap-4 px-2 py-5 transition-colors hover:bg-white/[0.04] sm:gap-6 sm:px-3 sm:py-6">
                    <span
                      className="mt-0.5 font-heading text-[11px] font-semibold tracking-[0.12em] text-orange transition-colors"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 font-heading text-base font-semibold leading-6 text-white transition-colors group-hover:text-orange sm:text-[17px]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className="mt-0.5 h-4 w-4 shrink-0 text-white/75 transition-transform duration-300 group-open:rotate-180 group-open:text-orange"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="pb-6 pl-[2.6rem] pr-6 motion-safe:animate-[fade-in-up_0.28s_ease-out] sm:pl-[3.75rem] sm:pr-10">
                    <p className="text-sm leading-7 text-white/80">{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
