// tailwind.config.ts — NNS Design System v1.0 (Dec 2025): deep navy + single warm-teal accent.
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { 950: "#0b1120", 900: "#0f172a", 800: "#1e293b", 700: "#334155" },
        accent: { 500: "#14b8a6", 600: "#0d9488", 700: "#0f766e", DEFAULT: "#0d9488" },
      },
      fontSize: {
        "6xl": ["3.75rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "5xl": ["3rem", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "4xl": ["2.25rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
      },
      maxWidth: { prose: "42rem" },
    },
  },
  plugins: [],
};

export default config;
