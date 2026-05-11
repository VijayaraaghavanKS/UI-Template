"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FadeInSection, itemVariants } from "@/components/ui/section";
import { cn, EASE } from "@/lib/utils";

type Quote = {
  name: string;
  role: string;
  quote: string;
  initial: string;
};

const quotes: Quote[] = [
  {
    name: "Anjali Mehra",
    role: "Architect · Indiranagar",
    quote:
      "It's the only restaurant in the city that makes me feel like I've gone somewhere. We end up here for every birthday now.",
    initial: "A",
  },
  {
    name: "Rohan D'Souza",
    role: "Coffee importer · Cooke Town",
    quote:
      "The pork vindaloo is honest food cooked by people who actually care. I've eaten it more times than I can count, and it keeps getting better.",
    initial: "R",
  },
  {
    name: "Priya Krishnan",
    role: "Writer · Sadashivanagar",
    quote:
      "Saffron & Stone reminds you that a good meal is a quiet conversation between a kitchen and a season. We bring out-of-town family here without fail.",
    initial: "P",
  },
  {
    name: "Vikram Bhat",
    role: "Cardiologist · Jayanagar",
    quote:
      "Warm staff, no pretension, exceptional cooking. The kind of place you root for.",
    initial: "V",
  },
  {
    name: "Meera Iyer",
    role: "Filmmaker · Whitefield",
    quote:
      "The room feels like a friend's home — until the food arrives and you remember you're somewhere extraordinary.",
    initial: "M",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  const visible = [0, 1, 2].map((offset) => quotes[(index + offset) % quotes.length]);

  return (
    <FadeInSection className="py-20 md:py-32 bg-cream-deep/40 border-y border-ink/5">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <motion.div variants={itemVariants} className="text-center max-w-2xl mx-auto">
          <div className="eyebrow text-sage-dark mb-4">Kind words</div>
          <h2 className="heading-lg text-ink">
            Words from our <span className="italic font-normal text-terracotta">regulars.</span>
          </h2>
        </motion.div>

        <motion.div variants={itemVariants} className="mt-14 md:mt-16">
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {visible.map((q, i) => (
                <motion.div
                  key={q.name + i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
                >
                  <QuoteCard q={q} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="md:hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={quotes[index].name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                <QuoteCard q={quotes[index]} />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="flex items-center justify-center gap-2 mt-10">
          {quotes.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Show testimonial ${i + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all duration-500 ease-editorial",
                i === index ? "w-8 bg-terracotta" : "w-1.5 bg-ink/20 hover:bg-ink/40"
              )}
            />
          ))}
        </motion.div>
      </div>
    </FadeInSection>
  );
}

function QuoteCard({ q }: { q: Quote }) {
  return (
    <article className="relative h-full rounded-card bg-cream border-l-2 border-sage shadow-card p-7 md:p-8">
      <p className="font-display italic text-lg md:text-xl leading-relaxed text-ink">
        &ldquo;{q.quote}&rdquo;
      </p>
      <div className="mt-6 flex items-center gap-3">
        <div className="size-10 rounded-full bg-sage/20 text-sage-dark flex items-center justify-center font-display text-lg">
          {q.initial}
        </div>
        <div>
          <div className="text-sm font-medium text-ink">{q.name}</div>
          <div className="text-xs text-ink-muted">{q.role}</div>
        </div>
      </div>
    </article>
  );
}
