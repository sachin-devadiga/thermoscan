import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#142B45",
        midnight: "#0B1929",
        blue: "#2463A6",
        orange: "#F47B35",
        mist: "#F4F6F8",
        line: "#E2E8F0",
        ink: "#172B40",
        slate: "#64748B",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Arial", "sans-serif"],
        heading: ["var(--font-manrope)", "Arial", "sans-serif"],
      },
      maxWidth: {
        content: "1200px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(11, 25, 41, 0.04), 0 18px 45px -32px rgba(11, 25, 41, 0.28)",
        float: "0 14px 35px -18px rgba(11, 25, 41, 0.45)",
      },
      keyframes: {
        "scan-line": {
          "0%": { transform: "translateY(-10%)", opacity: "0" },
          "12%": { opacity: "0.7" },
          "88%": { opacity: "0.7" },
          "100%": { transform: "translateY(1000%)", opacity: "0" },
        },
        "thermal-glow": {
          "0%,100%": { boxShadow: "0 0 8px rgba(244,123,53,0.16)" },
          "50%": { boxShadow: "0 0 20px rgba(244,123,53,0.42)" },
        },
        "thermal-pulse": {
          "0%": { opacity: "0.58" },
          "50%": { opacity: "1" },
          "100%": { opacity: "0.58" },
        },
        "text-reveal": {
          "0%": { opacity: "0", transform: "translateY(100%) scale(1)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "text-reveal-stagger": {
          "0%": { opacity: "0", transform: "translateY(16px) rotate(0.5deg)" },
          "100%": { opacity: "1", transform: "translateY(0) rotate(0deg)" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-left": {
          "0%": { opacity: "0", transform: "translateX(24px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "fade-in-right": {
          "0%": { opacity: "0", transform: "translateX(-24px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "hero-thermal-flash": {
          "0%": { opacity: "0.12" },
          "50%": { opacity: "0.8" },
          "100%": { opacity: "0.12" },
        },
        "hero-thermal-core": {
          "0%": { opacity: "0", transform: "scale(0.12)" },
          "70%": { opacity: "1", transform: "scale(1.18)" },
          "100%": { opacity: "0.72", transform: "scale(0.95)" },
        },
        "thermal-core-pulse": {
          "0%": { opacity: "0.15", transform: "scale(0.94)" },
          "50%": { opacity: "0.5", transform: "scale(1.08)" },
          "100%": { opacity: "0.15", transform: "scale(0.94)" },
        },
        "thermal-hotspot-cycle": {
          "0%,100%": { opacity: "0", transform: "scale(0.2)" },
          "12%,42%": { opacity: "0.85", transform: "scale(1.18)" },
          "52%,68%": { opacity: "0.65", transform: "scale(0.85)" },
          "78%,90%": { opacity: "0", transform: "scale(0.3)" },
        },
        "thermal-hotspot-inner": {
          "0%,100%": { opacity: "0.45", transform: "scale(0.8)" },
          "50%": { opacity: "1", transform: "scale(1)" },
        },
        "number-count": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "20%": { opacity: "1", transform: "translateY(0)" },
          "75%": { opacity: "1", transform: "translateY(0)" },
          "100%": { opacity: "0", transform: "translateY(-8px)" },
        },
        "process-ring-border": {
          "0%": { strokeDashoffset: "20" },
          "50%": { strokeDashoffset: "0" },
          "100%": { strokeDashoffset: "-20" },
        },
        "footer-reveal": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "scan-line": "scan-line 9s linear infinite",
        "thermal-glow": "thermal-glow 4s ease-in-out infinite",
        "thermal-pulse": "thermal-pulse 2.5s ease-in-out infinite",
        "text-reveal": "text-reveal 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
        "text-reveal-stagger": "text-reveal-stagger 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
        "fade-in-up": "fade-in-up 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in-left": "fade-in-left 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in-right": "fade-in-right 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "hero-thermal-flash": "hero-thermal-flash 4.4s ease-out infinite",
        "hero-thermal-core": "hero-thermal-core 3.4s cubic-bezier(0.22, 1, 0.36, 1) infinite",
        "thermal-core-pulse": "thermal-core-pulse 2.4s ease-in-out infinite",
        "thermal-hotspot-cycle": "thermal-hotspot-cycle 4.8s ease-out infinite",
        "thermal-hotspot-inner": "thermal-hotspot-inner 2s ease-in-out infinite",
        "number-count": "number-count 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
        "process-ring-border": "process-ring-border 4.8s ease-in-out infinite",
        "footer-reveal": "footer-reveal 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        marquee: "marquee 32s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
