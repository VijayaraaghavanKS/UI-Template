"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownToLine } from "lucide-react";
import { FadeInSection, itemVariants } from "@/components/ui/section";

const dishes = [
  {
    name: "Goan pork vindaloo",
    note: "Slow-braised shoulder, palm vinegar, Bedgi chilli, pão.",
    price: "₹780",
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Kerala fish moilee",
    note: "Day-boat seer, young coconut milk, curry leaf, kokum.",
    price: "₹720",
    img: "https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Burrata, monsoon greens",
    note: "Coorg burrata, amaranth, green chilli oil, charred lime.",
    price: "₹650",
    img: "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Smoked Nilgiri lamb",
    note: "Open-fire shoulder, fermented black garlic, jowar roti.",
    price: "₹890",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Bisi bele, heirloom rice",
    note: "Rajamudi rice, lentils, tamarind, ghee-roasted cashew.",
    price: "₹520",
    img: "https://images.unsplash.com/photo-1631292784640-2b24be784d7d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Coconut & jaggery kulfi",
    note: "Slow-churned, single-estate jaggery, salted cashew brittle.",
    price: "₹360",
    img: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=1200&q=80",
  },
];

export function Menu() {
  return (
    <FadeInSection
      id="menu"
      className="py-20 md:py-32 px-5 sm:px-8 lg:px-16 mx-auto max-w-7xl"
    >
      <motion.div variants={itemVariants} className="max-w-2xl">
        <div className="eyebrow text-sage-dark mb-5">Spring · Summer 2026</div>
        <h2 className="heading-lg text-ink">
          What we're cooking <span className="italic font-normal text-terracotta">this season.</span>
        </h2>
        <p className="mt-5 text-ink-muted text-base md:text-lg">
          Six plates from the current menu. Sourced from farms within four
          hours of the kitchen, where we can help it.
        </p>
      </motion.div>

      <motion.div
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
        }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-14"
      >
        {dishes.map((d) => (
          <motion.article
            key={d.name}
            variants={itemVariants}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="group cursor-pointer rounded-card bg-cream-deep/40 border border-ink/5 overflow-hidden shadow-card hover:shadow-lift transition-shadow duration-500 ease-editorial"
          >
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={d.img}
                alt={d.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-[1200ms] ease-editorial group-hover:scale-105"
              />
            </div>
            <div className="p-5 md:p-6">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-xl md:text-2xl text-ink leading-tight">
                  {d.name}
                </h3>
                <span className="text-terracotta font-medium text-base whitespace-nowrap">
                  {d.price}
                </span>
              </div>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                {d.note}
              </p>
            </div>
          </motion.article>
        ))}
      </motion.div>

      <motion.div variants={itemVariants} className="mt-14 flex justify-center">
        <a
          href="#"
          className="group inline-flex items-center gap-2 text-ink hover:text-terracotta transition-colors duration-300"
        >
          <ArrowDownToLine className="size-4" />
          <span className="relative font-medium">
            Download the full menu (PDF)
            <span className="absolute left-0 -bottom-0.5 h-px w-full bg-terracotta scale-x-0 origin-left transition-transform duration-500 ease-editorial group-hover:scale-x-100" />
          </span>
        </a>
      </motion.div>
    </FadeInSection>
  );
}
