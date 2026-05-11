"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/Reveal";
import type { ClinicContent } from "@/lib/content";

export function Pricing({ clinic }: { clinic: ClinicContent }) {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  return (
    <section id="pricing" className="py-24 md:py-32">
      <Container>
        <Reveal className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[var(--brand-primary)]">
            Transparent pricing
          </p>
          <h2 className="font-serif text-4xl leading-[1.05] md:text-5xl">
            Care plans without the fine print.
          </h2>
        </Reveal>

        <div className="mb-10 flex justify-center">
          <div className="relative inline-flex rounded-full bg-white p-1 shadow-[var(--shadow-soft)]">
            {(["monthly", "yearly"] as const).map((opt) => (
              <button
                key={opt}
                onClick={() => setBilling(opt)}
                className="relative z-10 rounded-full px-5 py-2 text-sm font-medium capitalize transition-colors"
                style={{ color: billing === opt ? "white" : "var(--ink-muted)" }}
              >
                {opt}
                {billing === opt && (
                  <motion.span
                    layoutId="pricing-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-[var(--brand-primary)]"
                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {clinic.pricing.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.08}>
              <div
                className={`relative h-full rounded-[var(--radius-card)] bg-white p-8 shadow-[var(--shadow-soft)] ${
                  tier.featured ? "lg:-translate-y-3 conic-border isolate" : ""
                }`}
              >
                {tier.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[var(--brand-primary)] px-3 py-1 text-xs text-white">
                    Most loved
                  </span>
                )}
                <h3 className="font-serif text-2xl">{tier.name}</h3>
                <p className="mt-5 flex items-baseline gap-1">
                  <span className="font-serif text-5xl tracking-tight">${tier.price}</span>
                  <span className="text-sm text-[var(--ink-muted)]">/ {tier.billing}</span>
                </p>
                <ul className="mt-6 space-y-3 text-sm">
                  {tier.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <Check size={18} className="mt-0.5 text-[var(--brand-primary)] flex-none" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <LinkButton
                  href="#book"
                  variant={tier.featured ? "primary" : "secondary"}
                  className="mt-8 w-full"
                >
                  Choose {tier.name}
                </LinkButton>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
