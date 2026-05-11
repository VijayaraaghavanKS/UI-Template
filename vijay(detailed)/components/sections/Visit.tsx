"use client";

import { MapPin, Phone, MessageCircle, Mail, Instagram, Navigation } from "lucide-react";
import { motion } from "framer-motion";
import { FadeInSection, itemVariants } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const hours = [
  ["Tuesday to Thursday", "6:30 pm to 11:00 pm"],
  ["Friday and Saturday", "12:30 to 3:00, 6:30 to 11:30"],
  ["Sunday", "12:30 pm to 4:00 pm"],
  ["Monday", "Closed for the day"],
];

export function Visit() {
  return (
    <FadeInSection id="visit" className="py-24 md:py-40 px-5 sm:px-10 lg:px-20 mx-auto max-w-[1400px]">
      <motion.div variants={itemVariants} className="grid md:grid-cols-12 gap-10 mb-14 md:mb-20">
        <div className="md:col-span-3 flex items-center gap-3">
          <span className="text-saffron text-[0.7rem] tracking-[0.24em] tabular-nums">06</span>
          <span className="block h-px w-12 bg-ivory/20" />
          <span className="eyebrow text-ivory-muted">Find us</span>
        </div>
        <div className="md:col-span-9">
          <h2 className="heading-lg text-ivory max-w-2xl">
            14 Lavelle Crescent.
            <br />
            <span className="italic text-saffron">Through the green gate.</span>
          </h2>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
        <motion.div variants={itemVariants} className="lg:col-span-5 space-y-10">
          <div>
            <div className="flex items-start gap-4">
              <MapPin className="size-5 text-saffron mt-1 shrink-0" />
              <div>
                <div className="font-display text-2xl text-ivory leading-tight">
                  14, Lavelle Crescent
                </div>
                <div className="text-ivory-muted text-sm md:text-base mt-1 leading-[1.6]">
                  Off Lavelle Road, Ashok Nagar
                  <br />
                  Bengaluru 560001
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="eyebrow text-ivory-quiet mb-5">Hours</div>
            <dl className="border-t border-ivory/[0.08]">
              {hours.map(([day, time]) => (
                <div
                  key={day}
                  className="flex items-baseline justify-between gap-4 py-4 border-b border-ivory/[0.06]"
                >
                  <dt className="text-sm font-medium text-ivory">{day}</dt>
                  <dd className="text-sm text-ivory-muted text-right tabular-nums">{time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid sm:grid-cols-3 gap-y-4 gap-x-6 text-sm">
            <a
              href="tel:+918012345678"
              className="flex items-center gap-2 text-ivory hover:text-saffron transition-colors duration-500 ease-editorial"
            >
              <Phone className="size-4" /> +91 80 1234 5678
            </a>
            <a
              href="mailto:hello@saffronstone.in"
              className="flex items-center gap-2 text-ivory hover:text-saffron transition-colors duration-500 ease-editorial"
            >
              <Mail className="size-4" /> hello@saffronstone.in
            </a>
            <a
              href="https://instagram.com/saffronstone"
              className="flex items-center gap-2 text-ivory hover:text-saffron transition-colors duration-500 ease-editorial"
            >
              <Instagram className="size-4" /> @saffronstone
            </a>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-2">
            <a
              href="tel:+918012345678"
              className={cn(buttonVariants({ variant: "primary", size: "md" }), "flex-col h-auto py-4 gap-1.5")}
            >
              <Phone className="size-4" />
              <span className="text-[0.72rem]">Call</span>
            </a>
            <a
              href="https://wa.me/918012345678"
              className={cn(buttonVariants({ variant: "chilli", size: "md" }), "flex-col h-auto py-4 gap-1.5")}
            >
              <MessageCircle className="size-4" />
              <span className="text-[0.72rem]">WhatsApp</span>
            </a>
            <a
              href="https://maps.google.com/?q=Lavelle+Road+Bengaluru"
              target="_blank"
              rel="noreferrer"
              className={cn(buttonVariants({ variant: "ghost", size: "md" }), "flex-col h-auto py-4 gap-1.5")}
            >
              <Navigation className="size-4" />
              <span className="text-[0.72rem]">Directions</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="lg:col-span-7 relative overflow-hidden border border-ivory/[0.08] aspect-square lg:aspect-auto lg:min-h-[560px]"
        >
          <iframe
            title="Saffron and Stone on the map"
            src="https://www.google.com/maps?q=Lavelle+Road+Bengaluru&output=embed"
            className="w-full h-full dark-map"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ember-deep/30 via-transparent to-ember-deep/40" />
        </motion.div>
      </div>
    </FadeInSection>
  );
}
