import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import LegalPageShell from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The requested page could not be found.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <LegalPageShell
      eyebrow="404 — Not found"
      title="That page could not be found."
      intro="The link may have moved or the address may contain a typing error. You can return to the homepage or go straight to the enquiry form."
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-midnight"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return to homepage
        </Link>
        <Link
          href="/#contact"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-orange px-5 py-3 text-sm font-semibold text-midnight transition-colors hover:bg-orange/90"
        >
          Request a survey
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </LegalPageShell>
  );
}
