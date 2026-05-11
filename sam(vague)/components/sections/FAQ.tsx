"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/Reveal";
import type { ClinicContent } from "@/lib/content";

export function FAQ({ clinic }: { clinic: ClinicContent }) {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="py-24 md:py-32">
      <Container className="grid gap-14 lg:grid-cols-[1fr_2fr]">
        <Reveal>
          <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[var(--brand-primary)]">
            Common questions
          </p>
          <h2 className="font-serif text-4xl leading-[1.05] md:text-5xl">
            Answers, before you ask.
          </h2>
          <p className="mt-4 text-[var(--ink-muted)]">
            Still curious? Reach us at {clinic.phone} — we usually answer in under a
            minute during clinic hours.
          </p>
        </Reveal>

        <ul className="divide-y divide-[var(--ink)]/10 border-y border-[var(--ink)]/10">
          {clinic.faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-lg md:text-xl">{f.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="grid h-9 w-9 flex-none place-items-center rounded-full bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]"
                  >
                    <Plus size={18} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-12 text-[var(--ink-muted)]">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
