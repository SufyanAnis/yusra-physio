import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bone: "#F7F3EC", // warm off-white page background
        cream: "#FCFAF5", // alt surface
        surface: "#FFFFFF",
        pine: {
          DEFAULT: "#0E4C47", // primary deep teal
          dark: "#0A3A36",
          deep: "#072A27",
          600: "#125B55",
        },
        sage: {
          DEFAULT: "#CFE0D7", // soft fills
          soft: "#E7EFEA",
        },
        clay: {
          DEFAULT: "#B8694C", // muted terracotta accent (used sparingly)
          soft: "#EFE2DA",
        },
        ink: "#17231F", // body text
        muted: "#566B63", // secondary text
        line: "#E5DFD3", // hairline borders
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // modular scale ~1.25 (major third)
        xs: ["0.8rem", { lineHeight: "1.5" }],
        sm: ["0.9rem", { lineHeight: "1.6" }],
        base: ["1rem", { lineHeight: "1.7" }],
        lg: ["1.125rem", { lineHeight: "1.7" }],
        xl: ["1.25rem", { lineHeight: "1.5" }],
        "2xl": ["1.563rem", { lineHeight: "1.3" }],
        "3xl": ["1.953rem", { lineHeight: "1.2" }],
        "4xl": ["2.441rem", { lineHeight: "1.12" }],
        "5xl": ["3.052rem", { lineHeight: "1.06" }],
        "6xl": ["3.815rem", { lineHeight: "1.03" }],
      },
      maxWidth: {
        content: "72rem", // 1152px
        prose: "44rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(23,35,31,.04), 0 12px 32px -16px rgba(14,76,71,.22)",
        lift: "0 2px 4px rgba(23,35,31,.05), 0 24px 56px -24px rgba(14,76,71,.30)",
        cta: "0 10px 24px -10px rgba(14,76,71,.55)",
      },
      letterSpacing: {
        eyebrow: "0.18em",
      },
      keyframes: {
        "pulse-ring": {
          "0%": { boxShadow: "0 0 0 0 rgba(14,76,71,.35)" },
          "70%": { boxShadow: "0 0 0 16px rgba(14,76,71,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(14,76,71,0)" },
        },
      },
      animation: {
        "pulse-ring": "pulse-ring 2.6s infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
