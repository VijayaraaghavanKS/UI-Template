"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MapPin, Car, Accessibility } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/Reveal";
import type { ClinicContent } from "@/lib/content";

const today = () => {
  const d = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][new Date().getDay()];
  return d;
};

export function Location({ clinic }: { clinic: ClinicContent }) {
  const reduce = useReducedMotion();
  const t = today();

  return (
    <section id="contact" className="py-24 md:py-32">
      <Container>
        <Reveal className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[var(--brand-primary)]">
            Find us
          </p>
          <h2 className="font-serif text-4xl leading-[1.05] md:text-5xl">
            Plan your visit.
          </h2>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="relative overflow-hidden rounded-[var(--radius-card)] shadow-[var(--shadow-soft)]">
            <iframe
              title="Clinic location map"
              src={clinic.mapEmbedSrc}
              className="h-[420px] w-full"
              loading="lazy"
            />
            <motion.div
              initial={reduce ? { opacity: 1 } : { y: -20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.3 }}
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--brand-primary)] text-white shadow-xl">
                <MapPin size={22} />
              </span>
            </motion.div>
          </div>

          <div className="rounded-[var(--radius-card)] bg-white p-8 shadow-[var(--shadow-soft)]">
            <p className="text-sm text-[var(--ink-muted)]">Address</p>
            <p className="mt-1 font-serif text-xl leading-snug">{clinic.address}</p>

            <p className="mt-8 text-sm text-[var(--ink-muted)]">Hours</p>
            <ul className="mt-2 divide-y divide-[var(--ink)]/8">
              {clinic.hours.map((h) => (
                <li
                  key={h.day}
                  className={`flex justify-between py-2 text-sm ${
                    h.day === t ? "rounded-md bg-[var(--brand-primary)]/8 px-2" : ""
                  }`}
                >
                  <span className="font-medium">{h.day}</span>
                  <span className="text-[var(--ink-muted)]">
                    {h.closed ? "Closed" : `${h.open} – ${h.close}`}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 grid gap-3 text-sm text-[var(--ink-muted)]">
              <p className="flex items-center gap-2">
                <Car size={16} /> Free parking on Linden & Birch
              </p>
              <p className="flex items-center gap-2">
                <Accessibility size={16} /> Step-free entrance, ADA restrooms
              </p>
            </div>

            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block text-sm font-medium text-[var(--brand-primary)] underline-offset-4 hover:underline"
            >
              Get directions →
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
