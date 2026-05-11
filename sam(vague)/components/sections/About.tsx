"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/Reveal";

const photos = [
  "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=900&q=80",
  "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=900&q=80",
  "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=900&q=80",
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y0 = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 0]);
  const y2 = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section id="about" ref={ref} className="py-24 md:py-32">
      <Container className="grid gap-14 lg:grid-cols-2 lg:items-center">
        <div>
          <Reveal>
            <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[var(--brand-primary)]">
              About the practice
            </p>
            <h2 className="font-serif text-4xl leading-[1.05] md:text-5xl">
              A clinic that feels{" "}
              <span className="relative inline-block">
                like home.
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  height="10"
                  viewBox="0 0 200 10"
                  fill="none"
                  aria-hidden
                >
                  <motion.path
                    d="M2 6 C 50 -2, 150 12, 198 4"
                    stroke="var(--brand-secondary)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  />
                </svg>
              </span>
            </h2>
            <p className="mt-5 text-lg text-[var(--ink-muted)]">
              We're a family-run practice that's been serving our neighborhood for
              almost two decades. Same dentists, same hygienists, same calm rooms —
              the kind of continuity that makes good dentistry possible.
            </p>
            <p className="mt-4 text-lg text-[var(--ink-muted)]">
              No upselling. No fear tactics. Just a clear plan, fair pricing, and
              the time to answer every question.
            </p>
          </Reveal>
        </div>

        <div className="relative h-[460px] md:h-[560px]">
          {photos.map((src, i) => {
            const y = [y0, y1, y2][i];
            const positions = [
              "top-0 left-0 w-[58%] h-[55%]",
              "top-[18%] right-0 w-[55%] h-[55%]",
              "bottom-0 left-[12%] w-[60%] h-[45%]",
            ];
            return (
              <motion.div
                key={i}
                style={reduce ? undefined : { y }}
                className={`absolute overflow-hidden rounded-2xl shadow-[var(--shadow-soft)] ${positions[i]}`}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 30vw, 60vw"
                  className="object-cover"
                />
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
