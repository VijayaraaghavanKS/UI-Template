// Section: Meet the Doctor
// Adapt: swap photo + credentials. For a restaurant: "Meet the Chef".
// For a hotel: "Meet the Concierge". Pull-quote works as a brand statement
// for any owner-led service business.

"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { fadeUpSmall, viewport } from "@/lib/motion";

export function Doctor() {
  return (
    <section id="doctor" className="section">
      <div className="container grid gap-12 md:grid-cols-[1fr_1.1fr] md:gap-16">
        <motion.div
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          whileInView={{ clipPath: "inset(0 0 0 0)" }}
          viewport={viewport}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-bg-alt"
        >
          {/* TODO: swap with real owner/doctor portrait */}
          <Image
            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=80"
            alt="Dr. Anya Rao"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={{
            hidden: {},
            visible: { transition: { delayChildren: 0.15, staggerChildren: 0.1 } }
          }}
          className="flex flex-col justify-center"
        >
          <motion.p variants={fadeUpSmall} className="eyebrow">
            Meet the doctor
          </motion.p>
          <motion.h2
            variants={fadeUpSmall}
            className="display-2 mt-4 font-serif text-balance"
          >
            Dr. Anya Rao
          </motion.h2>
          <motion.p variants={fadeUpSmall} className="mt-1 text-ink-soft">
            BDS, MDS — Cosmetic &amp; Implant Dentistry · 12 years in practice
          </motion.p>

          <motion.div variants={fadeUpSmall} className="relative mt-10">
            <span
              aria-hidden
              className="absolute -left-2 -top-8 font-serif text-[120px] leading-none text-accent/70"
            >
              "
            </span>
            <blockquote className="font-serif-italic text-2xl leading-snug text-ink text-balance md:text-3xl">
              Dentistry should feel less clinical and more human. I want every
              visit to feel like a conversation, not a procedure.
            </blockquote>
          </motion.div>

          <motion.p
            variants={fadeUpSmall}
            className="mt-8 max-w-lg text-pretty text-ink-soft"
          >
            Anya trained in Mumbai and London before opening Lumen in 2014.
            She still answers her own appointment phone — and probably will
            until we hire someone who answers it the same way.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
