"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FadeInSection, itemVariants } from "@/components/ui/section";
import { cn, EASE } from "@/lib/utils";

type Quote = {
  name: string;
  role: string;
  quote: string;
};

// Real-sounding voices. No "exceptional" / "elevated" / "experience."
const quotes: Quote[] = [
  {
    name: "Anjali Mehra",
    role: "Architect, Indiranagar",
    quote:
      "The only restaurant in Bengaluru that makes me feel like I have gone somewhere. We come here for every birthday now.",
  },
  {
    name: "Rohan D'Souza",
    role: "Coffee importer, Cooke Town",
    quote:
      "The pork vindaloo is honest food cooked by people who care. I have eaten it more times than I can count, and it keeps getting better.",
  },
  {
    name: "Priya Krishnan",
    role: "Writer, Sadashivanagar",
    quote:
      "Saffron and Stone reminds you that a good meal is a quiet conversation between a kitchen and a season. I bring out-of-town family here without fail.",
  },
  {
    name: "Vikram Bhat",
    role: "Cardiologist, Jayanagar",
    quote:
      "Warm staff. No pretension. Exceptional cooking. The kind of place you root for.",
  },
  {
    name: "Meera Iyer",
    role: "Filmmaker, Whitefield",
    quote:
      "The room feels like a friend's home until the food arrives and you remember you are somewhere extraordinary.",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % quotes.length);
    }, 7000);
    return () => clearInterval(id);
  }, []);

  const current = quotes[index];

  return (
    <FadeInSection className="py-24 md:py-40 bg-ember-lacquer border-y border-ivory/[0.06]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 lg:px-20">
        <motion.div variants={itemVariants} className="grid md:grid-cols-12 gap-10 mb-14 md:mb-20">
          <div className="md:col-span-3 flex items-center gap-3">
            <span className="text-saffron text-[0.7rem] tracking-[0.24em] tabular-nums">05</span>
            <span className="block h-px w-12 bg-ivory/20" />
            <span className="eyebrow text-ivory-muted">The regulars</span>
          </div>
          <div className="md:col-span-9">
            <h2 className="heading-lg text-ivory max-w-2xl">
              From the people
              <br />
              who keep <span className="italic text-saffron">coming back.</span>
            </h2>
          </div>
        </motion.div>

        {/* Single rotating quote — magazine-spread style. Large italic display. */}
        <motion.div variants={itemVariants} className="grid md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-1 md:pt-5">
            <span className="font-display italic text-saffron text-7xl md:text-8xl leading-none">
              &ldquo;
            </span>
          </div>

          <div className="md:col-span-8">
            <div className="relative min-h-[260px] md:min-h-[200px]">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={current.name}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.7, ease: EASE }}
                >
                  <p className="font-display text-[1.6rem] md:text-[2.1rem] leading-[1.25] text-ivory tracking-tight">
                    {current.quote}
                  </p>
                  <footer className="mt-8 flex items-center gap-4">
                    <span className="block h-px w-10 bg-saffron" />
                    <div>
                      <div className="text-sm text-ivory font-medium tracking-wide">{current.name}</div>
                      <div className="text-xs text-ivory-muted mt-0.5">{current.role}</div>
                    </div>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>
          </div>

          {/* Dot rail on right — vertical, with line indicator. */}
          <div className="md:col-span-3 flex md:flex-col gap-2 md:gap-3 md:pt-4">
            {quotes.map((q, i) => (
              <button
                key={q.name}
                onClick={() => setIndex(i)}
                aria-label={`Show quote from ${q.name}`}
                className={cn(
                  "group flex items-center gap-3 text-left transition-colors duration-500 ease-editorial",
                  i === index ? "text-saffron" : "text-ivory-muted hover:text-ivory"
                )}
              >
                <span
                  className={cn(
                    "block h-px transition-all duration-500 ease-editorial bg-current",
                    i === index ? "w-10" : "w-4"
                  )}
                />
                <span className="text-[0.7rem] tracking-[0.22em] uppercase tabular-nums hidden md:inline">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </FadeInSection>
  );
}
