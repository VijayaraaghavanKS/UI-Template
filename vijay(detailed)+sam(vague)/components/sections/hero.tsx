// Section: Hero
// Adapt for restaurant: swap headline ("a table that feels like home"),
// portrait → chef photo, "Next available" pill → "Tonight, 7:30 — 2 seats."
// For a boutique: portrait → flatlay product shot, badge → "New collection."

"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const headline = [
  "Care",
  "that",
  "feels",
  "personal,",
  { word: "crafted", italic: true },
  "like",
  "art."
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pb-20 pt-[120px] md:min-h-[90vh] md:pt-[140px]"
    >
      {/* Drifting brand blob */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-[600px] w-[600px] rounded-full opacity-20 blur-3xl motion-safe:animate-blob-drift"
        style={{
          background:
            "radial-gradient(circle at center, var(--brand) 0%, transparent 70%)"
        }}
      />

      <div className="container grid items-center gap-12 md:grid-cols-[1.05fr_1fr] md:gap-16">
        {/* LEFT */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="eyebrow"
          >
            Family &amp; Cosmetic Dentistry · Est. 2014
          </motion.p>

          <h1 className="display-1 mt-5 font-serif text-balance text-ink">
            <span className="sr-only">Care that feels personal, crafted like art.</span>
            <span aria-hidden className="flex flex-wrap gap-x-[0.28em] gap-y-1">
              {headline.map((piece, i) => {
                const w = typeof piece === "string" ? piece : piece.word;
                const italic = typeof piece === "object" && piece.italic;
                return (
                  <span
                    key={i}
                    className="inline-block overflow-hidden align-baseline"
                  >
                    <motion.span
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{
                        duration: 0.7,
                        ease: [0.22, 1, 0.36, 1],
                        delay: 0.1 + i * 0.06
                      }}
                      className={
                        italic
                          ? "inline-block font-serif-italic text-brand"
                          : "inline-block"
                      }
                    >
                      {w}
                    </motion.span>
                  </span>
                );
              })}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-ink-soft"
          >
            A small, modern clinic in the heart of the city. We take fewer
            patients a day so each visit feels unhurried — and your teeth get
            the attention they deserve.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button asChild size="pill">
              <a href="#contact">
                Book a visit <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="pill" variant="ghost">
              <a href="#services">Our services</a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.95 }}
            className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-soft"
          >
            <span className="inline-flex items-center gap-1.5">
              <span className="text-accent">★</span>
              <span>4.9 on Google</span>
            </span>
            <span className="h-1 w-1 rounded-full bg-ink-soft/30" />
            <span>2,400+ patients</span>
            <span className="h-1 w-1 rounded-full bg-ink-soft/30" />
            <span>ADA-certified</span>
          </motion.div>
        </div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[460px]"
        >
          <div
            className="relative aspect-[4/5] w-full overflow-hidden bg-bg-alt"
            style={{ borderRadius: "280px 280px 28px 28px" }}
          >
            {/* TODO: swap with real dentist portrait */}
            <Image
              src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=80"
              alt="Dr. Anya Rao at Lumen Dental"
              fill
              priority
              sizes="(min-width: 768px) 460px, 100vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 mix-blend-multiply"
              style={{
                background:
                  "linear-gradient(180deg, rgba(15,27,26,0) 60%, rgba(15,27,26,0.18) 100%)"
              }}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -left-4 bottom-10 w-[230px] motion-safe:animate-float-y md:-left-8"
          >
            <div className="rounded-md border border-line bg-bg/95 p-4 shadow-card backdrop-blur">
              <div className="flex items-center gap-2 text-xs text-ink-soft">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-brand-2 opacity-60" />
                  <span className="relative h-2 w-2 rounded-full bg-brand" />
                </span>
                <span className="eyebrow !text-[10px]">Next available</span>
              </div>
              <p className="mt-2 font-serif text-lg text-ink">
                Tomorrow, 10:30 AM
              </p>
              <p className="text-xs text-ink-soft">Dr. Anya · 30 min slot</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
