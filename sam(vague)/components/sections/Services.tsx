"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import * as Icons from "lucide-react";
import { Container } from "@/components/ui/Container";
import type { ClinicContent } from "@/lib/content";

export function Services({ clinic }: { clinic: ClinicContent }) {
  const reduce = useReducedMotion();

  return (
    <section id="services" className="py-24 md:py-32">
      <Container>
        <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <p className="eyebrow mb-4">01 / Services</p>
            <h2 className="display text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.02] tracking-tight">
              The full clinic.
              <br />
              <span className="display-italic text-[var(--signal)]">One roof.</span>
            </h2>
          </div>
          <p className="text-[1.02rem] leading-relaxed text-[var(--ink-2)] lg:max-w-md">
            Routine, cosmetic, surgical, pediatric, and emergency in the same operatory.
            No referrals out unless we genuinely cannot do it better in-house.
          </p>
        </div>

        <div className="grid gap-0 hairline-t border-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
          {clinic.services.map((s, i) => {
            const Icon = (Icons[s.icon as keyof typeof Icons] ||
              Icons.Sparkles) as React.ComponentType<{ size?: number; strokeWidth?: number }>;
            return (
              <motion.a
                key={s.slug}
                href={`#service-${s.slug}`}
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: reduce ? 0 : (i % 4) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex h-full flex-col justify-between gap-12 border-[var(--line)] p-7 transition-colors hover:bg-[var(--paper-tile)] hairline-b sm:[&:nth-child(2n)]:border-l lg:[&:not(:nth-child(4n+1))]:border-l"
              >
                <div>
                  <div className="mb-7 flex items-baseline justify-between">
                    <Icon size={22} strokeWidth={1.3} />
                    <span className="mono text-[0.7rem] uppercase tracking-[0.14em] text-[var(--ink-mute)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="display text-[1.7rem] leading-[1.05] tracking-tight">
                    {s.name}
                  </h3>
                  <p className="mt-3 text-[0.93rem] leading-relaxed text-[var(--ink-mute)]">
                    {s.benefit}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[0.82rem] font-medium text-[var(--ink)]">
                  Details
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
