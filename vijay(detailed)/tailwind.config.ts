import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Bungalow After Dark — dark warm canvas, ember-toned, candlelit.
        ember: {
          DEFAULT: "#15110D",  // canvas, charcoal-ember (a tandoor at rest)
          deep: "#0B0907",     // deepest, behind hero photography
          lacquer: "#1F1A14",  // raised surface, paper-tier
          mantle: "#2A241D",   // card / form field
          glow: "#3B3128",     // top-of-canvas highlight at scroll holds
        },
        ivory: {
          DEFAULT: "#EDE5D2",  // body / display primary on dark
          muted: "#B8AC95",    // muted body
          quiet: "#7A715F",    // hairline rules, eyebrow secondary
        },
        // Single confident accent derived from saffron pigment (the brand name).
        saffron: {
          DEFAULT: "#E5A24A",  // hero accent, italic emphasis, prices, CTA fill
          warm: "#D8923B",     // hover fill
          quiet: "#9C6B30",    // section eyebrows, subtler accents
        },
        // Reserved secondary — kashmiri chilli, only for hover/CTA pressure.
        chilli: {
          DEFAULT: "#C25C2E",  // hover-on-saffron / focus emphasis
          deep: "#8F3F1E",     // pressed state, subtle borders on hot CTAs
        },
      },
      fontFamily: {
        display: ["var(--font-instrument)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        // Tight, editorial — not cushy SaaS-card 16px.
        card: "4px",
        btn: "0px",
        hero: "0px",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      boxShadow: {
        card: "0 1px 0 rgba(237,229,210,0.04)",
        lift: "0 24px 60px rgba(0,0,0,0.55)",
        glow: "0 0 0 1px rgba(229,162,74,0.4), 0 12px 36px rgba(229,162,74,0.15)",
      },
    },
  },
  plugins: [],
};

export default config;
