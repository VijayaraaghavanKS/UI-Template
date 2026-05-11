"use client";

import { MapPin, Phone, MessageCircle, Mail, Instagram, Navigation } from "lucide-react";
import { motion } from "framer-motion";
import { FadeInSection, itemVariants } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const hours = [
  ["Tuesday — Thursday", "6:30 pm – 11:00 pm"],
  ["Friday — Saturday", "12:30 pm – 3:00 pm · 6:30 pm – 11:30 pm"],
  ["Sunday", "12:30 pm – 4:00 pm"],
  ["Monday", "Closed"],
];

export function Visit() {
  return (
    <FadeInSection id="visit" className="py-20 md:py-32 px-5 sm:px-8 lg:px-16 mx-auto max-w-7xl">
      <motion.div variants={itemVariants} className="max-w-2xl mb-12 md:mb-16">
        <div className="eyebrow text-sage-dark mb-5">Find us</div>
        <h2 className="heading-lg text-ink">
          Visit the <span className="italic font-normal text-terracotta">bungalow.</span>
        </h2>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
        <motion.div variants={itemVariants} className="space-y-8">
          <div>
            <div className="flex items-start gap-3">
              <MapPin className="size-5 text-terracotta mt-1 shrink-0" />
              <div>
                <div className="font-display text-xl text-ink">
                  14, Lavelle Crescent
                </div>
                <div className="text-ink-muted text-sm md:text-base">
                  Off Lavelle Road, Ashok Nagar
                  <br />
                  Bengaluru 560001
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="eyebrow text-ink-muted mb-4">Hours</div>
            <dl className="divide-y divide-ink/10 border-y border-ink/10">
              {hours.map(([day, time]) => (
                <div
                  key={day}
                  className="flex items-start justify-between gap-4 py-3"
                >
                  <dt className="text-sm font-medium text-ink-soft">{day}</dt>
                  <dd className="text-sm text-ink-muted text-right">{time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid sm:grid-cols-3 gap-y-3 gap-x-6 text-sm">
            <a
              href="tel:+918012345678"
              className="flex items-center gap-2 text-ink hover:text-terracotta transition-colors"
            >
              <Phone className="size-4" /> +91 80 1234 5678
            </a>
            <a
              href="mailto:hello@saffronstone.in"
              className="flex items-center gap-2 text-ink hover:text-terracotta transition-colors"
            >
              <Mail className="size-4" /> hello@saffronstone.in
            </a>
            <a
              href="https://instagram.com/saffronstone"
              className="flex items-center gap-2 text-ink hover:text-terracotta transition-colors"
            >
              <Instagram className="size-4" /> @saffronstone
            </a>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-2">
            <a
              href="tel:+918012345678"
              className={cn(buttonVariants({ variant: "primary", size: "lg" }), "flex-col h-auto py-4 gap-1.5")}
            >
              <Phone className="size-4" />
              <span className="text-sm">Call</span>
            </a>
            <a
              href="https://wa.me/918012345678"
              className={cn(buttonVariants({ variant: "sage", size: "lg" }), "flex-col h-auto py-4 gap-1.5")}
            >
              <MessageCircle className="size-4" />
              <span className="text-sm">WhatsApp</span>
            </a>
            <a
              href="https://maps.google.com/?q=Lavelle+Road+Bengaluru"
              target="_blank"
              rel="noreferrer"
              className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "flex-col h-auto py-4 gap-1.5")}
            >
              <Navigation className="size-4" />
              <span className="text-sm">Directions</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="relative rounded-card overflow-hidden border border-ink/10 shadow-card aspect-square lg:aspect-auto lg:min-h-[500px]"
        >
          <iframe
            title="Saffron and Stone on the map"
            src="https://www.google.com/maps?q=Lavelle+Road+Bengaluru&output=embed"
            className="w-full h-full cream-map"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ink/5 rounded-card" />
        </motion.div>
      </div>
    </FadeInSection>
  );
}
