"use client";

import { Instagram, Facebook, Twitter } from "lucide-react";
import { FadeInSection, itemVariants } from "@/components/ui/section";
import { motion } from "framer-motion";

const quickLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Our story", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#visit" },
  { label: "Reservations", href: "#reserve" },
  { label: "Private events", href: "#" },
];

export function Footer() {
  return (
    <FadeInSection as="footer" className="bg-ink text-cream/80 pt-20 pb-10 px-5 sm:px-8 lg:px-16 mt-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-3">
          <motion.div variants={itemVariants}>
            <div className="font-display text-2xl text-cream">
              Saffron <span className="text-terracotta">&</span> Stone
            </div>
            <p className="mt-4 text-sm leading-relaxed text-cream/60 max-w-xs">
              Seasonal Indian cooking, plated with patience, in a colonial bungalow
              off Lavelle Road, Bengaluru.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="size-9 rounded-full border border-cream/15 flex items-center justify-center text-cream/70 hover:text-terracotta hover:border-terracotta transition-colors duration-300"
                  aria-label="Social"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <div className="eyebrow text-cream/50 mb-5">Visit</div>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-cream/70 hover:text-terracotta transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <div className="eyebrow text-cream/50 mb-5">From the kitchen, monthly</div>
            <p className="text-sm text-cream/60 mb-4 leading-relaxed">
              A short letter on the new menu, who's cooking, and what's in season.
              No spam, ever.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex border-b border-cream/20 focus-within:border-terracotta transition-colors"
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-transparent py-2.5 text-sm text-cream placeholder:text-cream/40 focus:outline-none"
              />
              <button
                type="submit"
                className="text-sm text-terracotta hover:text-terracotta-soft transition-colors px-3"
              >
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>

        <motion.div
          variants={itemVariants}
          className="mt-14 pt-6 border-t border-cream/10 flex flex-col-reverse md:flex-row items-center justify-between gap-3 text-xs text-cream/50"
        >
          <p>© {new Date().getFullYear()} Saffron & Stone. All rights reserved.</p>
          <p className="font-display italic">Crafted with care in Bengaluru.</p>
        </motion.div>
      </div>
    </FadeInSection>
  );
}
