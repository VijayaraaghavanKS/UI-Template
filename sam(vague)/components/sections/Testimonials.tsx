"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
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
    const t = setInterval(() => setIdx((i) => (i + 1) % items.length), 6000);
    return () => clearInterval(t);
  }, [paused, reduce, items.length]);

  const cur = items[idx];

  return (
    <section id="reviews" className="bg-[var(--surface)] py-24 md:py-32">
      <Container>
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[var(--brand-primary)]">
              What patients say
            </p>
            <h2 className="font-serif text-4xl leading-[1.05] md:text-5xl">
              {clinic.rating.score} ★ from {clinic.rating.count.toLocaleString()} reviews.
            </h2>
          </div>
          <div className="flex items-center gap-2" aria-label="Carousel controls">
            <button
              onClick={() => setIdx((i) => (i - 1 + items.length) % items.length)}
              aria-label="Previous review"
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--ink)]/10 bg-white"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play" : "Pause"}
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--ink)]/10 bg-white"
            >
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
            <button
              onClick={() => setIdx((i) => (i + 1) % items.length)}
              aria-label="Next review"
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--ink)]/10 bg-white"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </Reveal>

        <div
          className="relative min-h-[280px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.figure
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[var(--radius-card)] bg-white p-8 shadow-[var(--shadow-soft)] md:p-12"
            >
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: cur.rating }).map((_, i) => (
                  <Star key={i} size={18} className="fill-current" />
                ))}
              </div>
              <blockquote className="mt-5 font-serif text-2xl leading-snug md:text-3xl">
                &ldquo;{cur.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center justify-between text-sm text-[var(--ink-muted)]">
                <span className="font-medium text-[var(--ink)]">{cur.author}</span>
                <span>
                  {cur.source} · {cur.date}
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <div className="mt-6 flex justify-center gap-2">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                aria-label={`Go to review ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === idx ? "w-8 bg-[var(--brand-primary)]" : "w-1.5 bg-[var(--ink)]/15"
                }`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
