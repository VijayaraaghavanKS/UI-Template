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
    <section id="pricing" className="bg-[var(--canvas)] py-24 md:py-32 hairline-t">
      <Container>
        <Reveal className="mb-12 grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <p className="eyebrow mb-4">08 / Plans</p>
            <h2 className="display text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.02] tracking-tight">
              Itemized cost,
              <br />
              <span className="display-italic text-[var(--signal)]">
                before the chair.
              </span>
            </h2>
          </div>
          <p className="text-[1.02rem] leading-relaxed text-[var(--ink-2)] lg:max-w-md">
            Pay-per-visit if that fits, or a flat monthly plan that includes cleanings, exams, and 20 percent off everything else. Most patients save more than the plan costs in year one.
          </p>
        </Reveal>

        <div className="mb-10 flex items-center justify-start gap-1.5">
          <span className="eyebrow mr-3">Billing</span>
          <div className="relative inline-flex border border-[var(--line)] bg-[var(--paper-tile)] p-1">
            {(["monthly", "yearly"] as const).map((opt) => (
              <button
                key={opt}
                onClick={() => setBilling(opt)}
                className="relative z-10 px-4 py-1.5 text-[0.78rem] mono uppercase tracking-[0.12em]"
                style={{ color: billing === opt ? "var(--canvas)" : "var(--ink-2)" }}
              >
                {opt}
                {billing === opt && (
                  <motion.span
                    layoutId="pricing-pill"
                    className="absolute inset-0 -z-10 bg-[var(--ink)]"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-0 border-l border-t border-[var(--line)] lg:grid-cols-3">
          {clinic.pricing.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.06}>
              <div
                className={`relative h-full border-r border-b border-[var(--line)] p-8 ${
                  tier.featured ? "bg-[var(--ink)] text-[var(--canvas)]" : "bg-[var(--paper-tile)]"
                }`}
              >
                <div className="flex items-baseline justify-between">
                  <p className={`mono text-[0.7rem] uppercase tracking-[0.14em] ${tier.featured ? "text-[var(--canvas)]/60" : "text-[var(--ink-mute)]"}`}>
                    Plan {String(i + 1).padStart(2, "0")}
                  </p>
                  {tier.featured && (
                    <span className="mono rounded-[2px] border border-[var(--canvas)]/30 px-2 py-0.5 text-[0.65rem] uppercase tracking-[0.12em]">
                      Most chosen
                    </span>
                  )}
                </div>
                <h3 className="display mt-3 text-[1.8rem] leading-tight tracking-tight">
                  {tier.name}
                </h3>
                <p className="mt-6 flex items-baseline gap-1">
                  <span className="display text-[3.2rem] leading-none tracking-tight">
                    ${tier.price}
                  </span>
                  <span className={`mono text-[0.78rem] uppercase tracking-[0.12em] ${tier.featured ? "text-[var(--canvas)]/60" : "text-[var(--ink-mute)]"}`}>
                    / {tier.billing}
                  </span>
                </p>
                <ul className="mt-8 space-y-3 text-[0.9rem]">
                  {tier.features.map((f) => (
                    <li key={f} className="flex gap-2.5">
                      <Check
                        size={16}
                        strokeWidth={1.4}
                        className={`mt-0.5 flex-none ${tier.featured ? "text-[var(--canvas)]" : "text-[var(--signal)]"}`}
                      />
                      <span className={tier.featured ? "text-[var(--canvas)]/90" : ""}>{f}</span>
                    </li>
                  ))}
                </ul>
                <LinkButton
                  href="#book"
                  variant={tier.featured ? "secondary" : "primary"}
                  className={`mt-10 w-full ${
                    tier.featured
                      ? "!bg-[var(--canvas)] !text-[var(--ink)] !border-[var(--canvas)] hover:!bg-[var(--signal)] hover:!text-[var(--canvas)] hover:!border-[var(--signal)]"
                      : ""
                  }`}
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
