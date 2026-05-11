// Section: Process (horizontal scroll-pinned)
// Adapt: change the 4 step labels. For a boutique: Browse → Fit → Tailor →
// Deliver. For a hotel: Reserve → Arrive → Stay → Return. Vertical fallback
// on mobile preserves intent without the pinned scroll mechanic.

"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const steps = [
  {
    n: "01",
    title: "Book",
    body: "Pick a slot online or call us. We'll send a short form so the chair time isn't spent on paperwork."
  },
  {
    n: "02",
    title: "Consult",
    body: "Twenty unhurried minutes. We look, listen, and explain what we see — with pictures, not jargon."
  },
  {
    n: "03",
    title: "Treat",
    body: "A written plan, a written quote. You decide what's in and what waits. We start when you're ready."
  },
  {
    n: "04",
    title: "Follow-up",
    body: "A text the next morning, a call after two weeks. We finish what we start, and check in until you're settled."
  }
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"]
  });

  // Translate horizontally; with 4 cards, move 75% (3 of 4 widths)
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" className="bg-bg">
      {/* Mobile: vertical timeline */}
      <div className="container py-24 md:hidden">
        <p className="eyebrow">How it works</p>
        <h2 className="display-2 mt-4 font-serif">
          Four steps,{" "}
          <span className="font-serif-italic text-brand">no surprises</span>.
        </h2>
        <ol className="relative mt-12 space-y-10 border-l border-line pl-8">
          {steps.map((s) => (
            <li key={s.n} className="relative">
              <span className="absolute -left-[37px] flex h-8 w-8 items-center justify-center rounded-full border border-line bg-bg font-serif text-sm text-brand">
                {s.n}
              </span>
              <h3 className="font-serif text-2xl">{s.title}</h3>
              <p className="mt-2 text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Desktop: pinned horizontal */}
      <div ref={ref} className="relative hidden md:block" style={{ height: "400vh" }}>
        <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
          <div className="container pt-24">
            <div className="flex items-end justify-between gap-8">
              <div className="max-w-xl">
                <p className="eyebrow">How it works</p>
                <h2 className="display-2 mt-4 font-serif">
                  Four steps,{" "}
                  <span className="font-serif-italic text-brand">no surprises</span>.
                </h2>
              </div>
              <span className="font-serif text-ink-soft">scroll →</span>
            </div>
            <div className="mt-8 h-px w-full overflow-hidden bg-line">
              <motion.div
                style={{ width: progress }}
                className="h-px bg-brand"
              />
            </div>
          </div>

          <div className="relative mt-16 flex-1 overflow-hidden">
            <motion.div
              style={{ x }}
              className="flex h-full gap-8 px-[max(20px,5vw)] pb-16"
            >
              {steps.map((s, i) => {
                const start = i / steps.length;
                const end = (i + 1) / steps.length;
                return <StepCard key={s.n} step={s} start={start} end={end} progress={scrollYProgress} />;
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StepCard({
  step,
  start,
  end,
  progress
}: {
  step: { n: string; title: string; body: string };
  start: number;
  end: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const scale = useTransform(progress, [start, (start + end) / 2, end], [1, 1.3, 1]);
  const color = useTransform(
    progress,
    [start, (start + end) / 2, end],
    ["rgba(42,58,56,1)", "rgba(14,77,69,1)", "rgba(42,58,56,1)"]
  );

  return (
    <div className="flex h-full w-[min(80vw,560px)] flex-shrink-0 flex-col justify-center rounded-lg border border-line bg-bg-alt/40 p-12">
      <motion.span
        style={{ scale, color, transformOrigin: "left center" }}
        className="block font-serif text-7xl"
      >
        {step.n}
      </motion.span>
      <h3 className="mt-8 font-serif text-4xl">{step.title}</h3>
      <p className="mt-4 max-w-sm text-pretty text-lg leading-relaxed text-ink-soft">
        {step.body}
      </p>
    </div>
  );
}
