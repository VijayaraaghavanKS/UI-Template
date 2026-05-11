"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownToLine } from "lucide-react";
import { FadeInSection, itemVariants } from "@/components/ui/section";

// Each dish: name, price, sourcing line (one specific provenance), and ingredients
// surfaced on hover. NO marketing verbs. Just plate + place.
const dishes = [
  {
    name: "Goan pork vindaloo",
    price: "780",
    note: "Slow-braised shoulder, palm vinegar from Saligao, Bedgi chilli.",
    ingredients: ["Pork shoulder", "Palm vinegar", "Bedgi chilli", "Pão", "Garam"],
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1400&q=85",
  },
  {
    name: "Kerala fish moilee",
    price: "720",
    note: "Day-boat seer from Mangalore, young coconut milk, curry leaf.",
    ingredients: ["Seer fish", "Coconut milk", "Curry leaf", "Kokum", "Green chilli"],
    img: "https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&w=1400&q=85",
  },
  {
    name: "Burrata, monsoon greens",
    price: "650",
    note: "Coorg burrata, amaranth from the kitchen garden, charred lime.",
    ingredients: ["Burrata", "Amaranth", "Green chilli oil", "Charred lime", "Honey"],
    img: "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&w=1400&q=85",
  },
  {
    name: "Charred Nilgiri lamb",
    price: "890",
    note: "Open-fire shoulder, fermented black garlic, jowar roti.",
    ingredients: ["Lamb shoulder", "Black garlic", "Jowar", "Smoked salt", "Pepper"],
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=85",
  },
  {
    name: "Bisi bele, Rajamudi rice",
    price: "520",
    note: "Heirloom Rajamudi, lentils, tamarind, ghee-roasted cashew.",
    ingredients: ["Rajamudi rice", "Toor dal", "Tamarind", "Cashew", "Ghee"],
    img: "https://images.unsplash.com/photo-1631292784640-2b24be784d7d?auto=format&fit=crop&w=1400&q=85",
  },
  {
    name: "Coconut & jaggery kulfi",
    price: "360",
    note: "Single-estate jaggery from Mandya, salted cashew brittle.",
    ingredients: ["Coconut milk", "Jaggery", "Cashew", "Sea salt", "Cardamom"],
    img: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=1400&q=85",
  },
];

export function Menu() {
  return (
    <FadeInSection
      id="menu"
      className="py-24 md:py-40 px-5 sm:px-10 lg:px-20 mx-auto max-w-[1400px]"
    >
      <motion.div variants={itemVariants} className="grid md:grid-cols-12 gap-10 items-end mb-16 md:mb-20">
        <div className="md:col-span-3 flex items-center gap-3">
          <span className="text-saffron text-[0.7rem] tracking-[0.24em] tabular-nums">03</span>
          <span className="block h-px w-12 bg-ivory/20" />
          <span className="eyebrow text-ivory-muted">May menu</span>
        </div>
        <div className="md:col-span-6">
          <h2 className="heading-lg text-ivory">
            Six plates,
            <br />
            <span className="italic text-saffron">cooked tonight.</span>
          </h2>
        </div>
        <p className="md:col-span-3 text-ivory-muted text-sm leading-[1.7]">
          The full menu is sixteen plates. Six are below. The rest arrive at
          the table.
        </p>
      </motion.div>

      <motion.div
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
        }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 md:gap-x-8 gap-y-12 md:gap-y-16"
      >
        {dishes.map((d, i) => (
          <motion.article
            key={d.name}
            variants={itemVariants}
            className="group relative"
          >
            {/* Image block — saffron tick at corner, slow zoom on hover. */}
            <div className="relative aspect-[4/5] overflow-hidden bg-ember-lacquer">
              <Image
                src={d.img}
                alt={d.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-[1400ms] ease-editorial group-hover:scale-[1.05]"
              />
              {/* Subtle bottom shade that deepens on hover. */}
              <div className="absolute inset-0 bg-gradient-to-t from-ember-deep/60 via-transparent to-transparent transition-opacity duration-500 ease-editorial group-hover:opacity-90" />
              <span className="absolute top-4 left-4 text-saffron text-[0.65rem] tracking-[0.22em] tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            {/* Caption block — name + leader-dots + price; sourcing note;
                ingredients reveal vertically on hover. */}
            <div className="mt-5 relative">
              <div className="flex items-baseline gap-3">
                <h3 className="font-display text-[1.5rem] md:text-[1.7rem] text-ivory leading-tight tracking-tight">
                  {d.name}
                </h3>
                <span
                  className="flex-1 border-b border-dotted border-ivory/25 translate-y-[-4px]"
                  aria-hidden
                />
                <span className="text-saffron font-medium tabular-nums whitespace-nowrap">
                  ₹{d.price}
                </span>
              </div>
              <p className="mt-2 text-[0.92rem] text-ivory-muted leading-[1.65]">
                {d.note}
              </p>

              {/* Ingredient annotation — the signature hover.
                  Hidden by default, animates open on group-hover. */}
              <div
                className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-700 ease-editorial overflow-hidden"
                aria-hidden
              >
                <div className="min-h-0 overflow-hidden">
                  <ul className="flex flex-wrap gap-x-3 gap-y-1 mt-4 pt-4 border-t border-ivory/[0.08] text-[0.7rem] uppercase tracking-[0.18em] text-ivory-quiet">
                    {d.ingredients.map((ing) => (
                      <li key={ing} className="inline-flex items-center gap-2">
                        <span className="block size-1 bg-saffron/70 rounded-full" />
                        {ing}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>

      <motion.div variants={itemVariants} className="mt-20 flex justify-center">
        <a
          href="#"
          className="group inline-flex items-center gap-3 text-ivory hover:text-saffron transition-colors duration-500 ease-editorial"
        >
          <ArrowDownToLine className="size-4" />
          <span className="relative font-medium tracking-[0.16em] uppercase text-[0.78rem]">
            Print the full menu
            <span className="absolute left-0 -bottom-1 h-px w-full bg-saffron scale-x-0 origin-left transition-transform duration-700 ease-editorial group-hover:scale-x-100" />
          </span>
        </a>
      </motion.div>
    </FadeInSection>
  );
}
