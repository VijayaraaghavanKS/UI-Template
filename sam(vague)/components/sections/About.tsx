"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/Reveal";

const photos = [
  {
    src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=900&q=80",
    caption: "Operatory 02",
  },
  {
    src: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=900&q=80",
    caption: "Reception",
  },
  {
    src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=900&q=80",
    caption: "Sterilization",
  },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y0 = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const y1 = useTransform(scrollYProgress, [0, 1], [10, -10]);
  const y2 = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section id="about" ref={ref} className="py-24 md:py-32">
      <Container className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <Reveal>
            <p className="eyebrow mb-4">03 / The practice</p>
            <h2 className="display text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.02] tracking-tight">
              Family-run.
              <br />
              <span className="display-italic text-[var(--signal)]">
                Continuity matters.
              </span>
            </h2>
            <div className="mt-8 space-y-5 text-[1.02rem] leading-relaxed text-[var(--ink-2)]">
              <p>
                Same dentists, same hygienists, same operatories for eighteen years.
                Continuity is how we catch the cracked molar before it becomes a root
                canal, and how we keep your file accurate when something changes.
              </p>
              <p>
                No upselling. No fear tactics. A written treatment plan with itemized
                cost before any drill turns on. If we cannot do something better than
                a specialist, we will say so and refer out.
              </p>
            </div>

            {/* Credential strip — clinical, mono, factual */}
            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-[var(--line)] pt-6">
              <div>
                <dt className="eyebrow">Certifications</dt>
                <dd className="mt-1.5 text-[0.95rem] text-[var(--ink)]">
                  ADA, AGD, OSAP
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Sterilization</dt>
                <dd className="mt-1.5 text-[0.95rem] text-[var(--ink)]">
                  CDC + OSHA verified
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Languages</dt>
                <dd className="mt-1.5 text-[0.95rem] text-[var(--ink)]">
                  EN · ES · ZH · HI
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Emergency line</dt>
                <dd className="mt-1.5 text-[0.95rem] mono text-[var(--ink)]">
                  24 / 7
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <div className="relative h-[460px] md:h-[600px]">
          {photos.map((p, i) => {
            const y = [y0, y1, y2][i];
            const positions = [
              "top-0 left-0 w-[60%] h-[52%]",
              "top-[16%] right-0 w-[52%] h-[52%]",
              "bottom-0 left-[10%] w-[58%] h-[44%]",
            ];
            return (
              <motion.div
                key={i}
                style={reduce ? undefined : { y }}
                className={`absolute overflow-hidden rounded-[var(--radius-tile)] border border-[var(--line)] ${positions[i]}`}
              >
                <Image
                  src={p.src}
                  alt={p.caption}
                  fill
                  sizes="(min-width: 1024px) 30vw, 60vw"
                  className="object-cover"
                />
                <span className="mono absolute left-2 bottom-2 rounded-[2px] bg-[var(--ink)]/80 px-2 py-1 text-[0.65rem] uppercase tracking-[0.12em] text-[var(--canvas)]">
                  {p.caption}
                </span>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
