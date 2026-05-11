"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";

const steps = [
  { n: 1, title: "Book", body: "Pick a slot online in under 60 seconds. We confirm by text within an hour." },
  { n: 2, title: "Verify", body: "We pull and verify your insurance before you walk in. No desk surprises." },
  { n: 3, title: "Treat", body: "Written plan and itemized cost before the first procedure begins. Sedation if you want it." },
  { n: 4, title: "Follow up", body: "Same hygienist remembers your file next visit. Recall reminders by text, not robocalls." },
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
        <div className="mb-14 grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <p className="eyebrow mb-4">07 / How it works</p>
            <h2 className="display text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.02] tracking-tight">
              From booking
              <br />
              <span className="display-italic text-[var(--signal)]">
                to follow-up.
              </span>
            </h2>
          </div>
          <p className="text-[1.02rem] leading-relaxed text-[var(--ink-2)] lg:max-w-md">
            Four touchpoints. Each one is engineered to remove a friction we kept hearing about: phone tag, desk surprises, mid-treatment cost reveals, and post-visit silence.
          </p>
        </div>

        <div className="relative grid gap-10 md:grid-cols-4 md:gap-0">
          <svg
            className="pointer-events-none absolute inset-x-0 top-7 hidden h-px md:block"
            viewBox="0 0 1000 1"
            preserveAspectRatio="none"
            aria-hidden
          >
            <motion.line
              x1="0"
              y1="0.5"
              x2="1000"
              y2="0.5"
              stroke="var(--ink)"
              strokeWidth="1"
              strokeDasharray="1000"
              style={reduce ? { strokeDashoffset: 0 } : { strokeDashoffset: dashOffset }}
            />
          </svg>

          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="relative md:px-6 md:[&:not(:first-child)]:border-l md:border-[var(--line)]"
            >
              <div className="flex items-center gap-4">
                <span className="grid h-14 w-14 place-items-center border border-[var(--ink)] bg-[var(--canvas)] mono text-[0.78rem] uppercase tracking-[0.12em]">
                  {String(s.n).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-6 display text-[1.6rem] leading-[1.05] tracking-tight">
                {s.title}
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-[var(--ink-mute)]">
                {s.body}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
