// tailwind.config.ts - Design System v1.0
import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary - Deep Navy (replaces bright blue)
        primary: {
          50: "#f8fafc",   // Lightest tint - subtle backgrounds
          100: "#f1f5f9",  // Light tint - badges, hovers
          200: "#e2e8f0",  // Borders on light surfaces
          300: "#cbd5e1",  // Muted borders
          400: "#94a3b8",  // Muted text/icons
          500: "#64748b",  // Base slate
          600: "#475569",  // Medium
          700: "#334155",  // Medium dark
          800: "#1e293b",  // Dark - for headers
          900: "#0f172a",  // Darkest - for backgrounds
          DEFAULT: "#1e293b",
        },
        // Accent - Warm Teal (single accent color)
        accent: {
          500: "#14b8a6",  // Light accent
          600: "#0d9488",  // Primary accent
          700: "#0f766e",  // Hover state
          DEFAULT: "#0d9488",
        },
        // Text Colors
        text: {
          primary: "#1a1a1a",    // Headlines
          secondary: "#4a5568",  // Body text
          tertiary: "#718096",   // Captions, meta
          inverse: "#ffffff",    // On dark backgrounds
        },
        // Neutrals (keeping existing gray scale but ensuring consistency)
        gray: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
        },
        // Keep teal for consistency
        teal: {
          500: "#14b8a6",
          600: "#0d9488",
          700: "#0f766e",
        },
      },
      // Typography variables
      fontSize: {
        '6xl': ['3.75rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],  // 60px - Hero headline
        '5xl': ['3rem', { lineHeight: '1.2', letterSpacing: '-0.02em' }],     // 48px - Page titles
        '4xl': ['2.25rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }], // 36px - Section headlines
        '3xl': ['1.875rem', { lineHeight: '1.3' }],                          // 30px - Subsection headlines
        '2xl': ['1.5rem', { lineHeight: '1.3' }],                            // 24px - Card titles
        'xl': ['1.25rem', { lineHeight: '1.6' }],                            // 20px - Large body
        'lg': ['1.125rem', { lineHeight: '1.6' }],                           // 18px - Body large
        'base': ['1rem', { lineHeight: '1.6' }],                             // 16px - Body default
        'sm': ['0.875rem', { lineHeight: '1.4' }],                           // 14px - Captions
        'xs': ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.1em' }],    // 12px - Labels
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: "none",
            color: "#4a5568", // text-secondary
            a: {
              color: "#0d9488", // accent-600
              "&:hover": {
                color: "#0f766e", // accent-700
              },
            },
          },
        },
      },
    },
  },
  plugins: [typography],
};

export default config;
