import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import LegalPageShell from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Image credits",
  description:
    "Sources and licences for the illustrative photography, reference thermography and video thumbnails used on this website.",
  robots: {
    index: false,
    follow: true,
  },
};

const images = [
  {
    file: "hero-inspection.jpg",
    description: "Surveyor inspecting a ceiling",
    creator: "Pexels contributor",
    source: "https://www.pexels.com/photo/8293645/",
    licence: "Pexels licence",
    licenceUrl: "https://www.pexels.com/license/",
  },
  {
    file: "about-inspection.jpg",
    description: "Surveyor checking a wall socket",
    creator: "Pexels contributor",
    source: "https://www.pexels.com/photo/8292797/",
    licence: "Pexels licence",
    licenceUrl: "https://www.pexels.com/license/",
  },
  {
    file: "gallery-inspection-1.jpg",
    description: "Surveyor checking a ceiling",
    creator: "Pexels contributor",
    source: "https://www.pexels.com/photo/8293648/",
    licence: "Pexels licence",
    licenceUrl: "https://www.pexels.com/license/",
  },
  {
    file: "gallery-inspection-2.jpg",
    description: "Hard-hatted person inspecting a wall and glazing",
    creator: "Pexels contributor",
    source: "https://www.pexels.com/photo/7937758/",
    licence: "Pexels licence",
    licenceUrl: "https://www.pexels.com/license/",
  },
  {
    file: "gallery-thermal-display.jpg",
    description: "Thermal camera display",
    creator: "Pexels contributor",
    source: "https://www.pexels.com/photo/7859790/",
    licence: "Pexels licence",
    licenceUrl: "https://www.pexels.com/license/",
  },
  {
    file: "gallery-commercial-facade.jpg",
    description: "Modern building facades",
    creator: "Pexels contributor",
    source: "https://www.pexels.com/photo/3568260/",
    licence: "Pexels licence",
    licenceUrl: "https://www.pexels.com/license/",
  },
  {
    file: "gallery-exterior-inspection.jpg",
    description: "Hard-hatted person checking a doorway",
    creator: "Pexels contributor",
    source: "https://www.pexels.com/photo/8293678/",
    licence: "Pexels licence",
    licenceUrl: "https://www.pexels.com/license/",
  },
  {
    file: "gallery-thermal-facade.jpg",
    description: "Thermal reference image of a structure",
    creator: "Jim D'Aloisio",
    source:
      "https://commons.wikimedia.org/wiki/File:Aqua_Tower_thermal_imaging.jpg",
    licence: "CC0 1.0 public domain dedication",
    licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
];

export default function ImageCreditsPage() {
  return (
    <LegalPageShell
      eyebrow="Site information"
      title="Image credits"
      intro="Photographs on this website are illustrative or reference imagery. Video clips are published by ThermoScan and show equipment in use. Neither photographs nor clips are presented as proof of a defect or a verified result."
    >
      <div className="rounded-lg border border-line bg-mist p-5 text-sm leading-6 text-slate">
        <p>
          Licensed stock photography is identified by its Pexels source. Pexels
          images are used under the{" "}
          <a
            href="https://www.pexels.com/license/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue underline underline-offset-4"
          >
            Pexels licence
          </a>
          . The openly licensed thermal reference image is provided under CC0.
          Attribution is retained here for transparency even where the licence
          does not require it.
        </p>
      </div>

      <ul className="mt-10 divide-y divide-line border-y border-line">
        {images.map((image) => (
          <li key={image.file} className="py-5">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
              <div>
                <h2 className="font-heading text-base font-semibold text-navy">
                  {image.description}
                </h2>
                <p className="mt-1 text-sm text-slate">
                  Creator: {image.creator} · File: {image.file}
                </p>
              </div>
              <div className="text-sm sm:text-right">
                <a
                  href={image.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-blue underline underline-offset-4"
                >
                  Source
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <p className="mt-1 text-xs text-slate">
                  <a
                    href={image.licenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-navy"
                  >
                    {image.licence}
                  </a>
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <section aria-labelledby="video-assets" className="mt-10">
        <h2
          id="video-assets"
          className="font-heading text-xl font-semibold text-navy"
        >
          Video assets
        </h2>
        <div className="mt-3 space-y-3 text-sm leading-7 text-slate">
          <p>
            The video thumbnails identify clips published on the ThermoScan
            YouTube channel. The clips remain hosted by YouTube and are embedded
            only after a visitor presses play.
          </p>
          <p>
            Playback uses YouTube&apos;s privacy-enhanced embed domain. Loading a
            video may allow YouTube to process technical data under Google&apos;s
            own terms and privacy policy.
          </p>
        </div>
      </section>

      <section aria-labelledby="imagery-policy" className="mt-10">
        <h2
          id="imagery-policy"
          className="font-heading text-xl font-semibold text-navy"
        >
          Imagery policy
        </h2>
        <div className="mt-3 space-y-3 text-sm leading-7 text-slate">
          <p>
            Thermal images are affected by camera settings, weather, emissivity
            and material properties. A colourful thermal image is not proof of
            moisture or any other defect.
          </p>
          <p>
            If the business later adds photographs of its own surveys, it should
            record client permission and ensure captions accurately describe the
            scope and outcome. The illustrative disclaimer must not be removed
            from stock images.
          </p>
          <p>
            Typefaces:{" "}
            <a
              href="https://fonts.google.com/specimen/Manrope"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue underline underline-offset-4"
            >
              Manrope
            </a>{" "}
            and{" "}
            <a
              href="https://fonts.google.com/specimen/Inter"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue underline underline-offset-4"
            >
              Inter
            </a>{" "}
            are served through Google Fonts under the SIL Open Font License.
          </p>
        </div>
        <Link
          href="/"
          className="mt-8 inline-flex text-sm font-semibold text-blue underline underline-offset-4"
        >
          Return to the website
        </Link>
      </section>
    </LegalPageShell>
  );
}
