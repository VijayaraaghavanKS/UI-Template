// Section: FAQ
// Adapt: just rewrite the Q&As. Accordion + plus-to-x icon flip is universal.

"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion";
import { motion } from "motion/react";
import { fadeUpSmall, viewport } from "@/lib/motion";

const faqs = [
  {
    q: "Do you take walk-ins?",
    a: "We do, but the wait can be long. A booked slot means we've reserved the time for you — and we'd rather not keep you in a waiting room."
  },
  {
    q: "What if I haven't been to a dentist in years?",
    a: "Then you're like half our new patients. We'll take it slow, do an assessment, and put a no-judgement plan together. You decide the pace."
  },
  {
    q: "Is whitening safe for sensitive teeth?",
    a: "Usually yes. We use a desensitizing primer and adjust the gel strength based on your enamel. If we think it'll hurt, we tell you before you pay."
  },
  {
    q: "Do you treat children?",
    a: "From age three onwards. We have a separate room with smaller equipment, and we always show kids the tools before we use them."
  },
  {
    q: "What insurance do you accept?",
    a: "Most major Indian insurers. We file the paperwork for you — just bring your card and we'll handle the rest."
  },
  {
    q: "How do I prepare for my first visit?",
    a: "Nothing fancy. Brush as usual, bring a list of medications you're on, and arrive ten minutes early so we can do the forms over a cup of tea."
  }
];

export function FAQ() {
  return (
    <section id="faq" className="section">
      <div className="container grid gap-12 md:grid-cols-[1fr_1.5fr] md:gap-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } }
          }}
        >
          <motion.p variants={fadeUpSmall} className="eyebrow">
            FAQ
          </motion.p>
          <motion.h2
            variants={fadeUpSmall}
            className="display-2 mt-4 font-serif text-balance"
          >
            Things people{" "}
            <span className="font-serif-italic text-brand">actually ask</span>.
          </motion.h2>
          <motion.p
            variants={fadeUpSmall}
            className="mt-5 text-ink-soft text-pretty"
          >
            Still curious? Call us at{" "}
            <a className="underline underline-offset-2" href="tel:+919000000000">
              +91 90000 00000
            </a>
            . Anya picks up most days before noon.
          </motion.p>
        </motion.div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
