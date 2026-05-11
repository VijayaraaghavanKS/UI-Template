"use client";

import { Container } from "@/components/ui/Container";
import type { ClinicContent } from "@/lib/content";

export function TrustBar({ clinic }: { clinic: ClinicContent }) {
  const items = [...clinic.insurances, "ADA Member", "HIPAA Compliant", "ISO 9001"];
  const doubled = [...items, ...items];

  return (
    <section className="hairline-t hairline-b bg-[var(--canvas)] py-8">
      <Container>
        <div className="mb-5 flex items-baseline justify-between">
          <p className="eyebrow">Insurance and accreditation</p>
          <p className="eyebrow text-[var(--ink-mute)]/70">
            Verified at the desk before your first visit
          </p>
        </div>
        <div className="marquee relative overflow-hidden" aria-hidden>
          <div className="track flex w-max gap-10 whitespace-nowrap">
            {doubled.map((label, i) => (
              <span
                key={i}
                className="mono text-[0.78rem] uppercase tracking-[0.12em] text-[var(--ink-mute)] transition-colors hover:text-[var(--ink)]"
              >
                {label}
              </span>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[var(--canvas)] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[var(--canvas)] to-transparent" />
        </div>
      </Container>
    </section>
  );
}
