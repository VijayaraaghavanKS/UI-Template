// Section: Pricing
// Adapt: 3 tier cards work for almost any service. Restaurant: tasting menus.
// Hotel: room categories. Boutique: alteration tiers. Keep the middle featured
// card with brand background and subtle pulse — it always reads as "the pick".

"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeUpSmall, stagger, viewport } from "@/lib/motion";

const tiers = [
  {
    name: "Basic Checkup",
    price: "₹999",
    note: "per visit",
    features: [
      "Full mouth examination",
      "Scaling & polish",
      "Digital X-ray if needed",
      "Written follow-up plan"
    ]
  },
  {
    name: "Whitening",
    price: "₹4,999",
    note: "one session, in-clinic",
    featured: true,
    features: [
      "Custom LED whitening",
      "Shade-match consultation",
      "Take-home maintenance kit",
      "30-day sensitivity check-in",
      "Free top-up at 6 months"
    ]
  },
  {
    name: "Full Smile Makeover",
    price: "Custom",
    note: "quote within 48 hours",
    features: [
      "Veneers, whitening, alignment",
      "3D smile mock-up before any work",
      "Multi-visit treatment plan",
      "0% EMI partner financing"
    ]
  }
];

const payments = ["Visa", "Mastercard", "UPI", "Rupay", "Bajaj Finserv", "Cashe"];

export function Pricing() {
  return (
    <section id="pricing" className="section bg-bg-alt/40">
      <div className="container">
        <div className="max-w-xl">
          <p className="eyebrow">Pricing</p>
          <h2 className="display-2 mt-4 font-serif">
            Written quotes,{" "}
            <span className="font-serif-italic text-brand">honest numbers</span>.
          </h2>
          <p className="mt-5 text-lg text-ink-soft text-pretty">
            We publish our checkup and whitening prices because we think you
            should be able to see them before you walk in.
          </p>
        </div>

        <motion.div
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mt-14 grid gap-6 md:grid-cols-3"
        >
          {tiers.map((t) => (
            <motion.div
              key={t.name}
              variants={fadeUpSmall}
              className={[
                "relative flex flex-col rounded-lg p-8 md:p-10",
                t.featured
                  ? "bg-brand text-bg shadow-card md:scale-[1.04] motion-safe:animate-glow-pulse"
                  : "border border-line bg-bg text-ink"
              ].join(" ")}
            >
              {t.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-3 py-1 text-[11px] font-medium uppercase tracking-eyebrow text-ink">
                  Most booked
                </span>
              )}
              <h3 className="font-serif text-2xl">{t.name}</h3>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-serif text-5xl">{t.price}</span>
              </div>
              <p
                className={
                  t.featured
                    ? "mt-1 text-sm text-bg/70"
                    : "mt-1 text-sm text-ink-soft"
                }
              >
                {t.note}
              </p>

              <ul className="mt-8 space-y-3 text-sm">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        t.featured ? "text-accent" : "text-brand"
                      }`}
                      strokeWidth={2}
                    />
                    <span className={t.featured ? "text-bg/90" : "text-ink-soft"}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                asChild
                className={`mt-10 ${
                  t.featured
                    ? "bg-bg text-brand hover:bg-bg/90"
                    : ""
                }`}
                variant={t.featured ? "primary" : "ghost"}
              >
                <a href="#contact">Book {t.name.toLowerCase()}</a>
              </Button>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-16 rounded-md border border-line bg-bg p-6 md:p-8">
          <p className="eyebrow text-center">We accept</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-ink-soft">
            {payments.map((p) => (
              <span key={p} className="font-serif text-lg italic">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
