// Section: Services
// Adapt: replace icons + names. For a restaurant: Dinner, Brunch, Private
// Events, Catering, Wine Pairings, Cooking Classes. The 3×2 grid with
// "Learn more →" hover treatment is industry-agnostic.

"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  Stethoscope,
  Sparkles,
  AlignHorizontalDistributeCenter,
  Anchor,
  Baby,
  Gem
} from "lucide-react";
import { fadeUpSmall, stagger, viewport } from "@/lib/motion";

const services = [
  {
    icon: Stethoscope,
    name: "General Checkup",
    desc: "Twice-a-year visits with X-rays, cleaning, and a real conversation about what we see."
  },
  {
    icon: Sparkles,
    name: "Teeth Whitening",
    desc: "In-clinic LED whitening in one sitting. No sensitivity, no false promises."
  },
  {
    icon: AlignHorizontalDistributeCenter,
    name: "Invisalign",
    desc: "Clear aligners scanned, modeled, and shipped — most plans finish under a year."
  },
  {
    icon: Anchor,
    name: "Implants",
    desc: "Titanium implants for a single tooth or a full arch, planned with 3D imaging."
  },
  {
    icon: Baby,
    name: "Kids Dentistry",
    desc: "A gentler chair, smaller tools, and a sticker drawer. Their first visit matters."
  },
  {
    icon: Gem,
    name: "Cosmetic Veneers",
    desc: "Hand-shaded porcelain veneers. We mock up the smile in wax before we touch a tooth."
  }
];

export function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="max-w-2xl">
          <p className="eyebrow">What we do</p>
          <h2 className="display-2 mt-4 font-serif text-balance">
            Six things, done{" "}
            <span className="font-serif-italic text-brand">really</span> well.
          </h2>
          <p className="mt-5 text-lg text-ink-soft text-pretty">
            We don't offer everything under the sun. We offer what we're great
            at — and refer you out for the rest, no questions asked.
          </p>
        </div>

        <motion.ul
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mt-16 grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <motion.li
                key={s.name}
                variants={fadeUpSmall}
                className="group relative flex flex-col bg-bg p-8 transition-all duration-200 hover:bg-bg-alt/40 md:p-10"
              >
                <span
                  aria-hidden
                  className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand/8 text-brand transition-transform duration-200 group-hover:scale-110"
                  style={{ background: "rgba(14,77,69,0.08)" }}
                >
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <h3 className="mt-6 font-serif text-2xl text-ink">{s.name}</h3>
                <p className="mt-2 text-pretty text-ink-soft">{s.desc}</p>
                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-brand"
                >
                  <span>Learn more</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                </a>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
