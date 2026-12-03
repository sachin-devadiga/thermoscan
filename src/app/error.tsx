"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";
import Container from "@/components/Container";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[thermoscan] Page error:", error);
  }, [error]);

  return (
    <main className="flex min-h-[70vh] items-center bg-mist py-20">
      <Container className="max-w-xl">
        <div className="overflow-hidden rounded-xl border border-line bg-white shadow-card">
          <div className="h-1 w-full bg-orange" aria-hidden="true" />
          <div className="p-7 sm:p-9">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-orange/10 text-orange">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </span>
            <h1 className="mt-5 font-heading text-2xl font-semibold text-navy">
              Something went wrong loading this page.
            </h1>
            <p className="mt-3 text-sm leading-6 text-slate">
              You can try reloading the section below or return to the ThermoScan
              homepage.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={reset}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-orange px-5 py-3 text-sm font-semibold text-midnight transition-colors hover:bg-orange/90"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Try again
              </button>
              <Link
                href="/"
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-line px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-mist"
              >
                Back to homepage
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
