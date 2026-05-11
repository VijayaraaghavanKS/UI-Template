"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/Reveal";
import type { ClinicContent } from "@/lib/content";

export function Facility({ clinic }: { clinic: ClinicContent }) {
  const reduce = useReducedMotion();
  return (
    <section className="bg-white/60 py-24 md:py-32">
      <Container>
        <Reveal className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[var(--brand-primary)]">
            Inside the clinic
          </p>
          <h2 className="font-serif text-4xl leading-[1.05] md:text-5xl">
            Built around your comfort.
          </h2>
        </Reveal>

        <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-6 [scrollbar-width:thin]">
          {clinic.facility.map((f, i) => (
            <motion.article
              key={f.title}
              initial={reduce ? { opacity: 1 } : { opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="relative aspect-[4/5] w-[78vw] flex-shrink-0 snap-start overflow-hidden rounded-[var(--radius-card)] shadow-[var(--shadow-soft)] md:w-[420px]"
            >
              <Image src={f.image} alt={f.title} fill sizes="60vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <h3 className="font-serif text-2xl">{f.title}</h3>
                <p className="mt-2 text-sm text-white/85">{f.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
