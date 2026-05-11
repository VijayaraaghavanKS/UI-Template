"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import type { ClinicContent } from "@/lib/content";

function Counter({ to, format }: { to: number; format?: (n: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setVal(to);
      return;
    }
    const duration = 1600;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      setVal(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, reduce]);

  return <span ref={ref}>{format ? format(val) : val.toLocaleString()}</span>;
}

export function Stats({ clinic }: { clinic: ClinicContent }) {
  const tiles = [
    { label: "Years in practice", value: clinic.stats.yearsPractice, suffix: "" },
    { label: "Active patients", value: clinic.stats.patients, suffix: "+" },
    { label: "Procedures completed", value: clinic.stats.procedures, suffix: "+" },
    { label: "Google rating", value: clinic.stats.rating, isRating: true, suffix: "" },
  ];

  return (
    <section className="bg-[var(--ink)] py-20 text-[var(--canvas)] md:py-24">
      <Container>
        <p className="eyebrow mb-10 text-[var(--canvas)]/60">02 / By the numbers</p>
        <div className="grid gap-0 border-t border-[var(--canvas)]/15 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map((t, i) => (
            <motion.div
              key={t.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="border-[var(--canvas)]/15 px-1 py-8 sm:px-6 sm:[&:nth-child(2n)]:border-l lg:[&:not(:nth-child(4n+1))]:border-l border-b"
            >
              <p className="ticker text-[clamp(2.75rem,5.5vw,4.5rem)]">
                <Counter
                  to={t.isRating ? Math.round(t.value * 10) : t.value}
                  format={t.isRating ? (n) => (n / 10).toFixed(1) : undefined}
                />
                <span className="text-[var(--canvas)]/40">{t.suffix}</span>
              </p>
              <p className="mt-3 text-[0.82rem] text-[var(--canvas)]/60">{t.label}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
