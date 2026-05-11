// Section: Footer
// Adapt: rebrand wordmark + columns. The oversized outlined wordmark works
// for any premium service brand — change the text inside <OutlinedWordmark>.

import { Instagram, Twitter, Facebook } from "lucide-react";

const columns = [
  {
    heading: "Services",
    links: [
      "General Checkup",
      "Teeth Whitening",
      "Invisalign",
      "Implants",
      "Kids Dentistry",
      "Veneers"
    ]
  },
  {
    heading: "Clinic",
    links: ["About", "Doctor", "Pricing", "FAQ", "Reviews"]
  },
  {
    heading: "Visit",
    links: [
      "12B Khan Market",
      "New Delhi, 110003",
      "Mon – Sat · 9:30–7:00",
      "+91 90000 00000",
      "hello@lumendental.in"
    ]
  }
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg-alt/40 pt-20">
      <div className="container">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <div className="inline-flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-brand" />
              <span className="font-serif text-xl text-ink">
                Lumen <span className="font-serif-italic text-brand">Dental</span>
              </span>
            </div>
            <p className="mt-4 text-pretty text-ink-soft">
              A small, modern clinic for people who'd rather feel cared for
              than processed.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Instagram, Twitter, Facebook].map((I, i) => (
                <a
                  key={i}
                  href="#"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-ink/30 hover:text-ink"
                  aria-label="social"
                >
                  <I className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((c) => (
            <div key={c.heading}>
              <p className="eyebrow">{c.heading}</p>
              <ul className="mt-5 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-ink-soft underline-offset-2 hover:text-ink hover:underline"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-20" aria-hidden>
          <OutlinedWordmark />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line py-6 text-xs text-ink-soft">
          <span>© {new Date().getFullYear()} Lumen Dental. All rights reserved.</span>
          <span className="font-serif italic">Made with care in Delhi.</span>
        </div>
      </div>
    </footer>
  );
}

function OutlinedWordmark() {
  return (
    <svg
      viewBox="0 0 1200 220"
      className="w-full"
      style={{
        fontFamily: "var(--font-fraunces), Fraunces, serif",
        fontSize: "clamp(80px, 18vw, 200px)"
      }}
    >
      <text
        x="50%"
        y="78%"
        textAnchor="middle"
        fill="none"
        stroke="var(--ink)"
        strokeOpacity="0.18"
        strokeWidth="1.5"
        style={{ fontWeight: 500, letterSpacing: "-0.02em" }}
      >
        LUMEN DENTAL
      </text>
    </svg>
  );
}
