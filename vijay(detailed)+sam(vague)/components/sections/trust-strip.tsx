// Section: Trust Strip
// Adapt: swap stats for any service brand — restaurant ("18 years",
// "4.8 OpenTable", "85-seat dining room"), boutique ("Since 2009",
// "12 designers", "200+ pieces").

"use client";

import { motion, useInView, animate } from "motion/react";
import { useEffect, useRef, useState } from "react";

const logos = ["Vogue", "Forbes", "Wired", "Architectural Digest", "Monocle"];

const stats = [
  { value: 12, suffix: "+", label: "years caring" },
  { value: 2400, suffix: "+", label: "patients seen" },
  { value: 4.9, suffix: " ★", label: "Google rating", decimals: 1 },
  { value: 30, suffix: "+", label: "treatments offered" }
];

function Counter({
  to,
  suffix = "",
  decimals = 0
}: {
  to: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setValue(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(v)
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {decimals ? value.toFixed(decimals) : Math.round(value).toLocaleString()}
      {suffix}
    </span>
  );
}

export function TrustStrip() {
  return (
    <section className="section border-y border-line bg-bg-alt/40">
      <div className="container">
        <p className="eyebrow text-center">As featured in</p>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 h-px w-full max-w-3xl origin-left bg-line"
        />

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-ink-soft/70">
          {logos.map((l) => (
            <span
              key={l}
              className="font-serif text-lg italic tracking-tight md:text-xl"
            >
              {l}
            </span>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 gap-y-10 md:grid-cols-4 md:gap-x-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center md:text-left">
              <div className="font-serif text-5xl text-ink md:text-6xl">
                <Counter
                  to={s.value}
                  suffix={s.suffix}
                  decimals={s.decimals ?? 0}
                />
              </div>
              <p className="mt-2 text-sm text-ink-soft">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
