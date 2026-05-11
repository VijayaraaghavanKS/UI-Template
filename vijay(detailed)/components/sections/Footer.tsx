"use client";

import { Instagram, Facebook, Twitter } from "lucide-react";
import { FadeInSection, itemVariants } from "@/components/ui/section";
import { motion } from "framer-motion";

const quickLinks = [
  { label: "Menu", href: "#menu", n: "01" },
  { label: "Story", href: "#about", n: "02" },
  { label: "Room", href: "#gallery", n: "03" },
  { label: "Visit", href: "#visit", n: "04" },
  { label: "Reservations", href: "#reserve", n: "05" },
  { label: "Private suppers", href: "#", n: "06" },
];

export function Footer() {
  return (
    <FadeInSection as="footer" className="bg-ember-deep text-ivory-muted pt-24 pb-12 px-5 sm:px-10 lg:px-20 border-t border-ivory/[0.06]">
      <div className="mx-auto max-w-[1400px]">
        {/* Big editorial wordmark across the top of the footer. */}
        <motion.div variants={itemVariants} className="border-b border-ivory/[0.08] pb-16 mb-14">
          <div className="font-display text-[clamp(3.5rem,12vw,9rem)] text-ivory leading-[0.9] tracking-[-0.03em]">
            Saffron <span className="italic text-saffron">&amp;</span> Stone
          </div>
          <div className="mt-6 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <p className="text-ivory-muted text-sm md:text-base max-w-md leading-[1.7]">
              A bungalow kitchen on Lavelle Crescent, Bengaluru. Open Tuesday
              to Sunday, from 6:30.
            </p>
            <div className="flex items-center gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="size-10 border border-ivory/15 flex items-center justify-center text-ivory-muted hover:text-saffron hover:border-saffron transition-colors duration-500 ease-editorial"
                  aria-label="Social"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid gap-12 md:grid-cols-12">
          <motion.div variants={itemVariants} className="md:col-span-5">
            <div className="eyebrow text-ivory-quiet mb-5">A letter, once a month</div>
            <p className="text-sm text-ivory-muted mb-5 leading-[1.7] max-w-md">
              A short letter on the new menu, who is cooking, what is in season.
              No spam.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex border-b border-ivory/20 focus-within:border-saffron transition-colors duration-500"
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-transparent py-3 text-sm text-ivory placeholder:text-ivory-quiet/60 focus:outline-none"
              />
              <button
                type="submit"
                className="text-[0.72rem] tracking-[0.22em] uppercase text-saffron hover:text-saffron-warm transition-colors duration-500 px-3"
              >
                Subscribe
              </button>
            </form>
          </motion.div>

          <motion.div variants={itemVariants} className="md:col-span-4">
            <div className="eyebrow text-ivory-quiet mb-5">Visit</div>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-ivory-muted hover:text-saffron transition-colors duration-500 ease-editorial flex items-baseline gap-2"
                  >
                    <span className="text-saffron text-[0.6rem] tabular-nums opacity-70">{l.n}</span>
                    <span>{l.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants} className="md:col-span-3">
            <div className="eyebrow text-ivory-quiet mb-5">Address</div>
            <p className="text-sm text-ivory-muted leading-[1.7]">
              14 Lavelle Crescent,
              <br />
              Off Lavelle Road, Ashok Nagar,
              <br />
              Bengaluru 560001
            </p>
          </motion.div>
        </div>

        <motion.div
          variants={itemVariants}
          className="mt-16 pt-6 border-t border-ivory/[0.06] flex flex-col-reverse md:flex-row items-center justify-between gap-3 text-xs text-ivory-quiet"
        >
          <p>© {new Date().getFullYear()} Saffron and Stone. All rights reserved.</p>
          <p className="font-display italic">Built slow, in Bengaluru.</p>
        </motion.div>
      </div>
    </FadeInSection>
  );
}
