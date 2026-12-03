import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import LusionWebGLStage from "@/components/LusionWebGLStage";
import OpeningPreloader from "@/components/OpeningPreloader";
import ThermalCursor from "@/components/ThermalCursor";
import { businessConfig } from "@/data/business";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteDescription =
  "Non-contact thermal imaging surveys for homes, apartments and commercial buildings. Clear observations, licensed imagery and plainly stated limitations.";

export const viewport: Viewport = {
  themeColor: "#142B45",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(businessConfig.siteUrl),
  title: {
    default: `${businessConfig.siteName} | Moisture, Damp & Leak Surveys`,
    template: `%s | ${businessConfig.siteName}`,
  },
  description: siteDescription,
  keywords: [
    "thermal imaging inspection",
    "thermal imaging survey",
    "moisture inspection",
    "damp survey",
    "hidden leak investigation",
    "infrared building inspection",
    "residential thermal survey",
    "commercial thermal survey",
  ],
  applicationName: businessConfig.siteName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: businessConfig.siteName,
    title: `${businessConfig.siteName} | See the conditions behind the surface`,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: businessConfig.siteName,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  referrer: "strict-origin-when-cross-origin",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${inter.variable}`}
    >
      <body className="bg-[#060911] font-sans text-white antialiased">
        <LusionWebGLStage />
        <OpeningPreloader />
        <ThermalCursor />
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-md bg-orange px-4 py-3 text-sm font-semibold text-midnight transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
