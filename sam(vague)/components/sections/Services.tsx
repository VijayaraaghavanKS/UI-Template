"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import * as Icons from "lucide-react";
import { Container } from "@/components/ui/Container";
import type { ClinicContent } from "@/lib/content";

export function Services({ clinic }: { clinic: ClinicContent }) {
  const reduce = useReducedMotion();

  return (
    <section id="services" className="py-24 md:py-32">
      <Container>
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[var(--brand-primary)]">
            What we do
          </p>
          <h2 className="font-serif text-4xl leading-[1.05] md:text-5xl">
            Care for every stage of your smile.
          </h2>
          <p className="mt-4 text-lg text-[var(--ink-muted)]">
            From routine cleanings to full-mouth restorations — modern equipment,
            unhurried visits, and clear pricing every step of the way.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {clinic.services.map((s, i) => {
            const Icon = (Icons[s.icon as keyof typeof Icons] ||
              Icons.Sparkles) as React.ComponentType<{ size?: number }>;
            return (
              <motion.a
                key={s.slug}
                href={`#service-${s.slug}`}
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: reduce ? 0 : (i % 4) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={reduce ? undefined : { y: -6 }}
                className="group relative flex h-full flex-col justify-between rounded-[var(--radius-card)] border border-[var(--ink)]/8 bg-white p-6 shadow-[var(--shadow-soft)] transition-shadow hover:shadow-[var(--shadow-lift)]"
              >
                <div>
                  <div className="mb-5 grid h-11 w-11 place-items-center rounded-2xl bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] transition-transform group-hover:rotate-[-4deg] group-hover:scale-110">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-serif text-xl">{s.name}</h3>
                  <p className="mt-2 text-sm text-[var(--ink-muted)]">{s.benefit}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--brand-primary)]">
                  Learn more
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </motion.a>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
