// Section: Why Lumen (Bento)
// Adapt: keep the 2-col bento with one large feature card + three smalls.
// For a boutique: "Atelier in Lisbon" (big, parallax fabric photo) + small
// cards for "Made to order", "Free alterations", "Lifetime repairs".

"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ShieldCheck, Wallet, Wand2 } from "lucide-react";
import { fadeUpSmall, stagger, viewport } from "@/lib/motion";

const smalls = [
  {
    icon: Wand2,
    title: "Same-day crowns",
    body: "Our in-clinic CEREC mill carves your crown in 90 minutes. Walk out whole."
  },
  {
    icon: ShieldCheck,
    title: "Sedation options",
    body: "Nitrous oxide or oral sedation for anyone who'd rather sleep through it."
  },
  {
    icon: Wallet,
    title: "Transparent pricing",
    body: "Every quote is written, itemized, and good for 60 days. No surprises."
  }
];

export function WhyLumen() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section className="section bg-bg-alt/40">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="eyebrow">Why Lumen</p>
            <h2 className="display-2 mt-4 font-serif">
              A clinic that{" "}
              <span className="font-serif-italic text-brand">slows down</span>{" "}
              for you.
            </h2>
          </div>
          <p className="max-w-sm text-ink-soft">
            Small details, repeated a thousand times, add up to a place that
            feels different the moment you sit in the chair.
          </p>
        </div>

        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mt-14 grid gap-5 md:grid-cols-2"
        >
          {/* Big card */}
          <motion.div
            variants={fadeUpSmall}
            ref={ref}
            className="group relative overflow-hidden rounded-md border border-line bg-bg p-8 md:row-span-3 md:p-10"
          >
            <div className="flex h-full flex-col justify-between gap-10">
              <div>
                <p className="eyebrow text-brand">Sterilization, end-to-end</p>
                <h3 className="mt-3 font-serif text-3xl md:text-4xl text-balance">
                  Every instrument, twice-checked.
                </h3>
                <p className="mt-4 max-w-sm text-ink-soft text-pretty">
                  Class B autoclaves, color-coded trays, sealed pouches with a
                  tracking sticker. We don't cut corners on the boring stuff.
                </p>
              </div>

              <motion.div
                style={{ y }}
                className="relative aspect-[5/4] overflow-hidden rounded-md bg-gradient-to-br from-brand/10 via-bg to-accent/10"
              >
                {/* stylized illustration */}
                <svg
                  viewBox="0 0 400 320"
                  className="absolute inset-0 h-full w-full"
                  aria-hidden
                >
                  <defs>
                    <linearGradient id="ster" x1="0" x2="1" y1="0" y2="1">
                      <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.12" />
                    </linearGradient>
                  </defs>
                  <rect width="400" height="320" fill="url(#ster)" />
                  {Array.from({ length: 6 }).map((_, i) => (
                    <g key={i} transform={`translate(${40 + i * 56}, 80)`}>
                      <rect
                        width="40"
                        height="180"
                        rx="8"
                        fill="var(--bg)"
                        stroke="var(--brand)"
                        strokeOpacity="0.3"
                      />
                      <circle cx="20" cy="30" r="6" fill="var(--brand)" />
                      <line
                        x1="10"
                        y1="60"
                        x2="30"
                        y2="60"
                        stroke="var(--ink-soft)"
                        strokeOpacity="0.4"
                      />
                      <line
                        x1="10"
                        y1="80"
                        x2="30"
                        y2="80"
                        stroke="var(--ink-soft)"
                        strokeOpacity="0.4"
                      />
                    </g>
                  ))}
                  <circle
                    cx="350"
                    cy="50"
                    r="28"
                    fill="var(--accent)"
                    opacity="0.45"
                  />
                </svg>
              </motion.div>
            </div>
          </motion.div>

          {smalls.map((s) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                variants={fadeUpSmall}
                className="group relative rounded-md border border-line bg-bg p-8"
              >
                <Icon className="h-6 w-6 text-brand" strokeWidth={1.5} />
                <h3 className="relative mt-6 inline-block font-serif text-2xl">
                  {s.title}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-ink transition-transform duration-300 group-hover:scale-x-100" />
                </h3>
                <p className="mt-2 text-ink-soft text-pretty">{s.body}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
