import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#FAF6F0",
          deep: "#F2EBDF",
        },
        ink: {
          DEFAULT: "#1F1B16",
          soft: "#3A3530",
          muted: "#6B635A",
        },
        terracotta: {
          DEFAULT: "#C75D3C",
          dark: "#A94A2D",
          soft: "#E08A6E",
        },
        sage: {
          DEFAULT: "#8B9D7E",
          dark: "#6E8163",
          soft: "#B5C2A9",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "12px",
        btn: "8px",
        hero: "24px",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      boxShadow: {
        card: "0 1px 2px rgba(31,27,22,0.04), 0 4px 12px rgba(31,27,22,0.04)",
        lift: "0 6px 16px rgba(31,27,22,0.08), 0 16px 32px rgba(31,27,22,0.08)",
      },
      backgroundImage: {
        grain:
          "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.12 0 0 0 0 0.10 0 0 0 0 0.08 0 0 0 0.5 0'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.55'/></svg>\")",
      },
    },
  },
  plugins: [],
};

export default config;
