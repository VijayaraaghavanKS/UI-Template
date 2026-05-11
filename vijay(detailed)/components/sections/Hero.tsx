"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn, EASE } from "@/lib/utils";

// Tonight's plates — used in the hero subhead and the menu.
// Data lives at the top of the file per project convention.
const hero = {
  eyebrow: "Bengaluru · 2014",
  // Word-by-word reveal. Italic words flagged with i:true.
  headline: [
    { text: "Tonight,", i: false },
    { text: "the", i: true },
    { text: "bungalow", i: false },
    { text: "opens", i: true },
    { text: "at", i: false },
    { text: "six", i: true },
    { text: "thirty.", i: true },
  ],
  sub:
    "Goan pork vindaloo. Kerala fish moilee. Charred Nilgiri lamb over jowar roti. The May menu, the way Lavelle Road has eaten it for ten years.",
  // Hero photography — full-bleed candlelit dining room.
  image:
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2400&q=85",
  alt: "A dining room at dusk, candles low, a single bowl on the pass",
};

const wordVariant = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  // Signature move: scroll-driven ken-burns. 1 -> 1.12 scale + 14% y-drift.
  // Easing through framer-motion's default (linear, mapped) — visible but not greedy.
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const veilOpacity = useTransform(scrollYProgress, [0, 1], [0.85, 0.35]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative h-[100svh] min-h-[680px] w-full overflow-hidden bg-ember-deep"
    >
      <motion.div style={{ scale, y }} className="absolute inset-0 will-change-transform">
        <Image
          src={hero.image}
          alt={hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      {/* Two-layer veil — radial vignette over the corners + gradient lift from the bottom. */}
      <motion.div
        style={{ opacity: veilOpacity }}
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,transparent_0%,rgba(11,9,7,0.85)_75%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-ember-deep via-ember-deep/70 to-transparent"
      />

      <motion.div
        style={{ y: contentY }}
        className="relative z-10 h-full flex flex-col justify-end pb-20 md:pb-28 px-5 sm:px-10 lg:px-20 max-w-[1400px] mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
          className="flex items-center gap-3 mb-6 md:mb-8"
        >
          <span className="block h-px w-10 bg-saffron" />
          <span className="eyebrow text-saffron">{hero.eyebrow}</span>
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.085, delayChildren: 0.25 } },
          }}
          className="heading-xl text-ivory max-w-[18ch] flex flex-wrap gap-x-[0.28em] gap-y-1"
        >
          {hero.headline.map((w, idx) => (
            <span key={idx} className="overflow-hidden inline-block leading-[0.96]">
              <motion.span
                variants={wordVariant}
                transition={{ duration: 0.95, ease: EASE }}
                className={cn(
                  "inline-block",
                  w.i && "italic text-saffron font-display"
                )}
              >
                {w.text}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 1.1 }}
          className="mt-8 md:mt-10 max-w-xl text-ivory-muted text-base md:text-lg leading-[1.7]"
        >
          {hero.sub}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 1.3 }}
          className="mt-10 md:mt-14 flex flex-col sm:flex-row gap-3 sm:gap-4"
        >
          <a
            href="#reserve"
            className={cn(buttonVariants({ variant: "primary", size: "lg" }))}
          >
            Hold a table
          </a>
          <a
            href="#menu"
            className={cn(buttonVariants({ variant: "ghost", size: "lg" }))}
          >
            Read tonight&apos;s menu
          </a>
        </motion.div>
      </motion.div>

      {/* Bottom rule — small saffron tick + label, replaces chevron bounce. */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 1.6 }}
        className="absolute bottom-7 right-5 sm:right-10 lg:right-20 z-10 hidden sm:flex items-center gap-3 text-ivory-muted"
      >
        <span className="eyebrow text-[0.625rem]">Chapter I · The room</span>
        <span className="block h-px w-12 bg-saffron" />
      </motion.div>
    </section>
  );
}
