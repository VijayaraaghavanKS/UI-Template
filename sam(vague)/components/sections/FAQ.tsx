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
    <section id="faq" className="bg-[var(--canvas)] py-24 md:py-32 hairline-t">
      <Container className="grid gap-16 lg:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <p className="eyebrow mb-4">10 / Common questions</p>
          <h2 className="display text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.02] tracking-tight">
            Before
            <br />
            <span className="display-italic text-[var(--signal)]">
              you ask.
            </span>
          </h2>
          <p className="mt-6 text-[0.95rem] leading-relaxed text-[var(--ink-2)]">
            Still curious? Call {clinic.phone}. Average pickup is under a minute during clinic hours.
          </p>
        </Reveal>

        <ul className="border-t border-[var(--line)]">
          {clinic.faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className="border-b border-[var(--line)]">
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-start justify-between gap-6 py-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-baseline gap-4">
                    <span className="mono mt-1 flex-none text-[0.72rem] uppercase tracking-[0.12em] text-[var(--ink-mute)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[1.05rem] leading-snug md:text-[1.15rem]">
                      {f.q}
                    </span>
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="grid h-9 w-9 flex-none place-items-center border border-[var(--line)] bg-[var(--paper-tile)]"
                  >
                    <Plus size={16} strokeWidth={1.4} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pl-10 pr-14 text-[0.95rem] leading-relaxed text-[var(--ink-2)]">
                        {f.a}
                      </p>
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
