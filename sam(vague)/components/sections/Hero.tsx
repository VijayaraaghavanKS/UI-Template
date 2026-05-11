"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Phone, Calendar, Star, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import type { ClinicContent } from "@/lib/content";

const HEADLINE = "Gentle dental care your family will smile about";

export function Hero({ clinic }: { clinic: ClinicContent }) {
  const reduce = useReducedMotion();
  const words = HEADLINE.split(" ");

  return (
    <section className="mesh-bg grain relative isolate overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h1 className="font-serif text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.02] tracking-tight">
            {words.map((w, i) => (
              <motion.span
                key={i}
                initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: reduce ? 0 : i * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mr-[0.25em] inline-block"
              >
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: reduce ? 0 : words.length * 0.04 + 0.2 }}
            className="mt-6 max-w-xl text-lg text-[var(--ink-muted)] md:text-xl"
          >
            {clinic.tagline} New patients welcome — same-week appointments,
            transparent pricing, zero pressure.
          </motion.p>

          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: reduce ? 0 : words.length * 0.04 + 0.35 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <LinkButton href="#book" size="lg">
              <Calendar size={18} /> Book a visit
            </LinkButton>
            <LinkButton href={`tel:${clinic.phone}`} variant="secondary" size="lg">
              <Phone size={18} /> Call now
            </LinkButton>
          </motion.div>

          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: reduce ? 0 : words.length * 0.04 + 0.55 }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[var(--ink-muted)]"
          >
            <span className="inline-flex items-center gap-1.5">
              <Star size={16} className="fill-amber-400 stroke-amber-400" />
              <strong className="text-[var(--ink)]">{clinic.rating.score}</strong>
              <span>· {clinic.rating.count.toLocaleString()} Google reviews</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={16} className="text-[var(--brand-primary)]" />
              {clinic.rating.years} years caring for {clinic.address.split(",").pop()?.trim() || "our community"}
            </span>
          </motion.div>
        </div>

        <div className="relative">
          <motion.div
            initial={reduce ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              clipPath: reduce ? "inset(0)" : undefined,
            }}
            className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] shadow-[var(--shadow-lift)]"
          >
            <Image
              src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1200&q=80"
              alt="Smiling patient at Brightsmile Dental"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </motion.div>

          {/* Floating cards */}
          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="absolute -left-4 top-10 hidden rounded-2xl bg-white/95 p-4 shadow-[var(--shadow-soft)] backdrop-blur md:block float-y"
          >
            <p className="text-xs text-[var(--ink-muted)]">Next available</p>
            <p className="font-medium">Tomorrow · 2:15 PM</p>
          </motion.div>

          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85 }}
            className="absolute -right-4 bottom-12 hidden rounded-2xl bg-white/95 p-4 shadow-[var(--shadow-soft)] backdrop-blur md:block float-y"
            style={{ animationDelay: "1.5s" }}
          >
            <p className="text-xs text-[var(--ink-muted)]">Trusted by</p>
            <p className="font-medium">5,200+ happy patients</p>
          </motion.div>

          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="absolute left-8 -bottom-6 hidden rounded-2xl bg-[var(--brand-primary)] p-4 text-white shadow-[var(--shadow-soft)] md:block float-y"
            style={{ animationDelay: "3s" }}
          >
            <p className="text-xs opacity-90">Most insurance accepted</p>
            <p className="font-medium">No-surprise pricing</p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
