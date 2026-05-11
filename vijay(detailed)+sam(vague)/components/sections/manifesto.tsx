// Section: Manifesto (scroll-velocity marquee)
// A big editorial moment between sections. Two giant serif lines drift
// in opposite directions, speed tied to scroll velocity. Below, a slow
// word-by-word reveal of a 2-sentence statement of intent.
// Adapt for any brand: swap the manifesto words and the closing line.

"use client";

import {
  motion,
  useScroll,
  useTransform,
  useVelocity,
  useSpring,
  type MotionValue
} from "motion/react";
import { useRef } from "react";

const words = [
  "Unhurried",
  "Independent",
  "Family-run",
  "By appointment",
  "Khan Market",
  "Since 2014"
];

const statement =
  "We are a small clinic on purpose. Twelve patients a day, two chairs, one dentist who answers her own phone.".split(
    " "
  );

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Velocity-driven drift on the marquee rows
  const yVelocity = useVelocity(scrollYProgress);
  const smoothVel = useSpring(yVelocity, {
    damping: 50,
    stiffness: 400
  });
  const skew = useTransform(
    smoothVel,
    [-2, 0, 2],
    ["-4deg", "0deg", "4deg"],
    { clamp: false }
  );
  const speed = useTransform(
    smoothVel,
    [-2, 0, 2],
    [-220, 0, 220],
    { clamp: false }
  );

  // Per-word reveal driven by scroll progress
  const wordCount = statement.length;
  const start = 0.25;
  const end = 0.85;

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-bg py-[clamp(80px,12vw,160px)]"
    >
      {/* Top row drifts right with positive velocity */}
      <motion.div style={{ skewY: skew }} className="-mb-2">
        <DriftRow words={words} direction="left" extra={speed} baseDuration={50} />
      </motion.div>
      {/* Bottom row drifts opposite */}
      <motion.div style={{ skewY: skew }}>
        <DriftRow words={[...words].reverse()} direction="right" extra={speed} baseDuration={62} italic />
      </motion.div>

      {/* Statement — word-by-word reveal tied to scroll */}
      <div className="container mt-[clamp(60px,10vw,120px)]">
        <p className="eyebrow text-ink-soft">A note from the chair</p>
        <p className="mt-6 max-w-4xl font-serif text-balance text-[clamp(28px,4vw,52px)] leading-[1.1] text-ink">
          {statement.map((w, i) => {
            const wStart = start + (i / wordCount) * (end - start);
            const wEnd = wStart + (1 / wordCount) * (end - start) * 1.8;
            return (
              <ScrollWord
                key={i}
                progress={scrollYProgress}
                start={wStart}
                end={wEnd}
                text={w}
              />
            );
          })}
        </p>
        <div className="mt-10 flex items-center gap-3 text-sm text-ink-soft">
          <span className="h-px w-12 bg-ink-soft/40" />
          <span className="font-serif italic">Dr. Anya Rao</span>
        </div>
      </div>
    </section>
  );
}

function DriftRow({
  words,
  direction,
  extra,
  baseDuration,
  italic = false
}: {
  words: string[];
  direction: "left" | "right";
  extra: MotionValue<number>;
  baseDuration: number;
  italic?: boolean;
}) {
  const sequence = [...words, ...words, ...words];
  return (
    <div className="relative overflow-hidden">
      <motion.div
        className={`flex w-max items-center gap-10 whitespace-nowrap py-2 ${
          direction === "left"
            ? "motion-safe:animate-marquee-left"
            : "motion-safe:animate-marquee-right"
        }`}
        style={{
          animationDuration: `${baseDuration}s`,
          x: extra
        }}
      >
        {sequence.map((w, i) => (
          <span
            key={i}
            className={`inline-flex items-center gap-10 font-serif text-ink ${
              italic ? "font-serif-italic text-brand" : ""
            }`}
            style={{ fontSize: "clamp(64px, 12vw, 180px)", lineHeight: 0.95, letterSpacing: "-0.03em" }}
          >
            {w}
            <span
              aria-hidden
              className="inline-block h-2 w-2 shrink-0 rounded-full bg-accent"
            />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function ScrollWord({
  progress,
  start,
  end,
  text
}: {
  progress: MotionValue<number>;
  start: number;
  end: number;
  text: string;
}) {
  const opacity = useTransform(progress, [start, end], [0.18, 1]);
  const y = useTransform(progress, [start, end], [10, 0]);
  return (
    <>
      <motion.span style={{ opacity, y }} className="inline-block">
        {text}
      </motion.span>{" "}
    </>
  );
}
