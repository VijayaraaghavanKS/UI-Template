"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MapPin, Car, Accessibility, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/Reveal";
import type { ClinicContent } from "@/lib/content";

const today = () => {
  return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][new Date().getDay()];
};

export function Location({ clinic }: { clinic: ClinicContent }) {
  const reduce = useReducedMotion();
  const t = today();

  return (
    <section id="contact" className="bg-[var(--canvas)] py-24 md:py-32 hairline-t">
      <Container>
        <Reveal className="mb-12 grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <p className="eyebrow mb-4">12 / Find us</p>
            <h2 className="display text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.02] tracking-tight">
              Plan
              <br />
              <span className="display-italic text-[var(--signal)]">
                your visit.
              </span>
            </h2>
          </div>
          <p className="text-[1.02rem] leading-relaxed text-[var(--ink-2)] lg:max-w-md">
            Two-minute walk from MAX Yamhill, free parking on Linden and Birch, step-free entrance with an ADA restroom on the same floor.
          </p>
        </Reveal>

        <div className="grid gap-0 border border-[var(--line)] lg:grid-cols-[1.4fr_1fr]">
          <div className="relative overflow-hidden bg-[var(--ink)] lg:border-r lg:border-[var(--line)]">
            <iframe
              title="Clinic location map"
              src={clinic.mapEmbedSrc}
              className="h-[420px] w-full grayscale-[0.4] contrast-[0.92]"
              loading="lazy"
            />
            <motion.div
              initial={reduce ? { opacity: 1 } : { y: -16, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full"
            >
              <span className="grid h-10 w-10 place-items-center border border-[var(--ink)] bg-[var(--canvas)] text-[var(--ink)]">
                <MapPin size={16} strokeWidth={1.6} />
              </span>
            </motion.div>
          </div>

          <div className="bg-[var(--paper-tile)] p-8">
            <p className="eyebrow">Address</p>
            <p className="display mt-2 text-[1.4rem] leading-[1.2] tracking-tight">
              {clinic.address}
            </p>

            <p className="eyebrow mt-8">Hours</p>
            <ul className="mt-3 border-t border-[var(--line)]">
              {clinic.hours.map((h) => (
                <li
                  key={h.day}
                  className={`flex justify-between border-b border-[var(--line)] py-2 text-[0.88rem] ${
                    h.day === t ? "bg-[var(--canvas)] px-2 -mx-2" : ""
                  }`}
                >
                  <span className={`mono uppercase tracking-[0.12em] ${h.day === t ? "text-[var(--ink)]" : "text-[var(--ink-mute)]"}`}>
                    {h.day}{h.day === t ? "  ·  today" : ""}
                  </span>
                  <span className="mono">
                    {h.closed ? "Closed" : `${h.open} – ${h.close}`}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 grid gap-2 text-[0.85rem] text-[var(--ink-2)]">
              <p className="flex items-center gap-2">
                <Car size={14} strokeWidth={1.5} /> Free parking on Linden and Birch
              </p>
              <p className="flex items-center gap-2">
                <Accessibility size={14} strokeWidth={1.5} /> Step-free entrance, ADA restroom
              </p>
            </div>

            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="mono mt-6 inline-flex items-center gap-1.5 text-[0.78rem] uppercase tracking-[0.12em] text-[var(--ink)] hover:text-[var(--signal)]"
            >
              Get directions <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
