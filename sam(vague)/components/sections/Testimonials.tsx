"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/Reveal";
import type { ClinicContent } from "@/lib/content";

export function Testimonials({ clinic }: { clinic: ClinicContent }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const items = clinic.testimonials;

  useEffect(() => {
    if (paused || reduce) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % items.length), 7000);
    return () => clearInterval(t);
  }, [paused, reduce, items.length]);

  const cur = items[idx];

  return (
    <section id="reviews" className="py-24 md:py-32">
      <Container>
        <Reveal className="mb-12 grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <p className="eyebrow mb-4">09 / What patients say</p>
            <h2 className="display text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.02] tracking-tight">
              {clinic.rating.score}
              <span className="display-italic text-[var(--signal)]"> stars</span>,
              <br />
              {clinic.rating.count.toLocaleString()} reviews.
            </h2>
          </div>
          <p className="text-[1.02rem] leading-relaxed text-[var(--ink-2)] lg:max-w-md">
            Pulled verbatim from Google and Yelp. We do not curate, edit, or filter the negative ones. The full list is at the link below.
          </p>
        </Reveal>

        <div
          className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-start"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.figure
              key={idx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative border-l-2 border-[var(--ink)] pl-8 py-2"
            >
              <span className="mono absolute -top-1 left-8 text-[0.7rem] uppercase tracking-[0.14em] text-[var(--ink-mute)]">
                Review {String(idx + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <blockquote className="display mt-6 text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.2] tracking-tight">
                &ldquo;{cur.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 flex items-baseline justify-between text-[0.85rem]">
                <span className="font-medium">{cur.author}</span>
                <span className="mono text-[0.72rem] uppercase tracking-[0.12em] text-[var(--ink-mute)]">
                  {cur.source} · {cur.date}
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <div className="flex items-center gap-1 lg:flex-col lg:items-end" aria-label="Carousel controls">
            <button
              onClick={() => setIdx((i) => (i - 1 + items.length) % items.length)}
              aria-label="Previous review"
              className="grid h-10 w-10 place-items-center border border-[var(--line)] bg-[var(--paper-tile)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--canvas)]"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play" : "Pause"}
              className="grid h-10 w-10 place-items-center border border-[var(--line)] bg-[var(--paper-tile)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--canvas)]"
            >
              {paused ? <Play size={14} /> : <Pause size={14} />}
            </button>
            <button
              onClick={() => setIdx((i) => (i + 1) % items.length)}
              aria-label="Next review"
              className="grid h-10 w-10 place-items-center border border-[var(--line)] bg-[var(--paper-tile)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--canvas)]"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-start gap-1.5">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              aria-label={`Go to review ${i + 1}`}
              className={`h-px transition-all ${
                i === idx ? "w-10 bg-[var(--ink)]" : "w-5 bg-[var(--line)]"
              }`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
