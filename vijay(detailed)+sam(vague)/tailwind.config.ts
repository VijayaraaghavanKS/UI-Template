import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "2rem",
        lg: "3rem",
        xl: "5rem"
      },
      screens: { "2xl": "1200px" }
    },
    extend: {
      colors: {
        bg: "var(--bg)",
        "bg-alt": "var(--bg-alt)",
        ink: "var(--ink)",
        "ink-soft": "var(--ink-soft)",
        brand: "var(--brand)",
        "brand-2": "var(--brand-2)",
        accent: "var(--accent)",
        line: "var(--line)"
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Fraunces", "ui-serif", "Georgia", "serif"],
        sans: ["var(--font-inter)", "Inter", "ui-sans-serif", "system-ui"]
      },
      letterSpacing: {
        eyebrow: "0.14em"
      },
      borderRadius: {
        sm: "12px",
        md: "20px",
        lg: "28px"
      },
      boxShadow: {
        card: "0 20px 40px -20px rgba(15, 27, 26, 0.06)",
        pill: "inset 0 -1px 0 rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.06)"
      },
      keyframes: {
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(14, 77, 69, 0.18)" },
          "50%": { boxShadow: "0 0 40px 4px rgba(14, 77, 69, 0.28)" }
        },
        "float-y": {
          "0%, 100%": { transform: "translateY(-3px)" },
          "50%": { transform: "translateY(3px)" }
        },
        "blob-drift": {
          "0%": { transform: "translate(0,0) scale(1)" },
          "50%": { transform: "translate(40px,-30px) scale(1.06)" },
          "100%": { transform: "translate(0,0) scale(1)" }
        },
        "marquee-left": {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" }
        },
        "marquee-right": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" }
        }
      },
      animation: {
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
        "float-y": "float-y 4s ease-in-out infinite",
        "blob-drift": "blob-drift 40s ease-in-out infinite",
        "marquee-left": "marquee-left 60s linear infinite",
        "marquee-right": "marquee-right 75s linear infinite"
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};

export default config;
