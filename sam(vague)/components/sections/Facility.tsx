"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/Reveal";
import type { ClinicContent } from "@/lib/content";

export function Facility({ clinic }: { clinic: ClinicContent }) {
  const reduce = useReducedMotion();
  return (
    <section className="bg-[var(--canvas)] py-24 md:py-32 hairline-t">
      <Container>
        <Reveal className="mb-12 grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <p className="eyebrow mb-4">06 / Inside the clinic</p>
            <h2 className="display text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.02] tracking-tight">
              Equipment first.
              <br />
              <span className="display-italic text-[var(--signal)]">
                Then everything else.
              </span>
            </h2>
          </div>
          <p className="text-[1.02rem] leading-relaxed text-[var(--ink-2)] lg:max-w-md">
            iTero scanners in every operatory. CEREC mill on-site. CT-planned implants.
            HEPA filtration. The capability the work demands, not what the marketing folder shows.
          </p>
        </Reveal>

        <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-6 [scrollbar-width:thin]">
          {clinic.facility.map((f, i) => (
            <motion.article
              key={f.title}
              initial={reduce ? { opacity: 1 } : { opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] w-[78vw] flex-shrink-0 snap-start overflow-hidden border border-[var(--line)] rounded-[var(--radius-tile)] md:w-[420px]"
            >
              <Image src={f.image} alt={f.title} fill sizes="60vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/80 via-[var(--ink)]/20 to-transparent" />
              <span className="mono absolute left-4 top-4 rounded-[2px] bg-[var(--canvas)] px-2 py-1 text-[0.65rem] uppercase tracking-[0.12em] text-[var(--ink)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6 text-[var(--canvas)]">
                <h3 className="display text-[1.6rem] leading-[1.05] tracking-tight">
                  {f.title}
                </h3>
                <p className="mt-2 text-[0.9rem] text-[var(--canvas)]/85">
                  {f.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
