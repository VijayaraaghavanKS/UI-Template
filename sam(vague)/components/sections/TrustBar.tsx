"use client";

import { Container } from "@/components/ui/Container";
import type { ClinicContent } from "@/lib/content";

export function TrustBar({ clinic }: { clinic: ClinicContent }) {
  const items = [...clinic.insurances, "ADA Member", "HIPAA Compliant", "ISO 9001"];
  const doubled = [...items, ...items];

  return (
    <section className="border-y border-[var(--ink)]/5 bg-white/60 py-10">
      <Container>
        <p className="mb-6 text-center text-xs uppercase tracking-[0.18em] text-[var(--ink-muted)]">
          Insurance accepted · Accredited & trusted
        </p>
        <div className="marquee relative overflow-hidden" aria-hidden>
          <div className="marquee-track flex w-max gap-12 whitespace-nowrap">
            {doubled.map((label, i) => (
              <span
                key={i}
                className="text-lg font-serif text-[var(--ink)]/40 transition-colors hover:text-[var(--ink)]/80"
              >
                {label}
              </span>
            ))}
          </div>
          {/* Edge fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white/80 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white/80 to-transparent" />
        </div>
      </Container>
    </section>
  );
}
