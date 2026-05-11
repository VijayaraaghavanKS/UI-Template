"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";

const steps = [
  { n: 1, title: "Book", body: "Pick a slot online in under 60 seconds — no phone tag." },
  { n: 2, title: "Visit", body: "A quiet welcome, paperwork already done, no waiting room limbo." },
  { n: 3, title: "Treat", body: "Clear plan, transparent pricing, and pacing that respects you." },
  { n: 4, title: "Smile", body: "Follow-up by text. Real check-ins. Long-term care, not one-off visits." },
];

export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 30%"],
  });
  const dashOffset = useTransform(scrollYProgress, [0, 1], [1000, 0]);

  return (
    <section id="journey" ref={ref} className="py-24 md:py-32">
      <Container>
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[var(--brand-primary)]">
            How it works
          </p>
          <h2 className="font-serif text-4xl leading-[1.05] md:text-5xl">
            Your patient journey, simplified.
          </h2>
        </div>

        <div className="relative grid gap-10 md:grid-cols-4">
          <svg
            className="pointer-events-none absolute inset-x-6 top-7 hidden h-2 md:block"
            viewBox="0 0 1000 4"
            preserveAspectRatio="none"
            aria-hidden
          >
            <motion.path
              d="M0 2 L1000 2"
              stroke="var(--brand-primary)"
              strokeWidth="2"
              strokeDasharray="1000"
              style={reduce ? { strokeDashoffset: 0 } : { strokeDashoffset: dashOffset }}
              strokeLinecap="round"
            />
          </svg>

          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="relative"
            >
              <motion.div
                initial={reduce ? { scale: 1 } : { scale: 0.6 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.7 }}
                transition={{ type: "spring", stiffness: 200, damping: 14, delay: i * 0.12 }}
                className="grid h-14 w-14 place-items-center rounded-full bg-[var(--brand-primary)] font-serif text-xl text-white shadow-[var(--shadow-soft)]"
              >
                {s.n}
              </motion.div>
              <h3 className="mt-5 font-serif text-2xl">{s.title}</h3>
              <p className="mt-2 text-[var(--ink-muted)]">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
