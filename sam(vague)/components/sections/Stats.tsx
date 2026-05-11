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
    const duration = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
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
    { label: "Years in practice", value: clinic.stats.yearsPractice },
    { label: "Patients served", value: clinic.stats.patients },
    { label: "Procedures performed", value: clinic.stats.procedures },
    { label: "Google rating", value: clinic.stats.rating, isRating: true },
  ];

  return (
    <section className="bg-[var(--ink)] py-20 text-white">
      <Container>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map((t, i) => (
            <motion.div
              key={t.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="relative rounded-[var(--radius-card)] border border-white/10 p-7"
            >
              <p className="font-serif text-5xl tracking-tight md:text-6xl">
                <Counter
                  to={t.isRating ? Math.round(t.value * 10) : t.value}
                  format={
                    t.isRating ? (n) => (n / 10).toFixed(1) : undefined
                  }
                />
                {!t.isRating && t.value >= 1000 ? "+" : ""}
              </p>
              <p className="mt-2 text-sm text-white/70">{t.label}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
