"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FadeInSection, itemVariants } from "@/components/ui/section";

const images = [
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80", alt: "The dining room at dusk" },
  { src: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1200&q=80", alt: "Plated tasting course" },
  { src: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&w=1200&q=80", alt: "Spice mortar" },
  { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80", alt: "Hot pan at the line" },
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80", alt: "Bar at golden hour" },
  { src: "https://images.unsplash.com/photo-1565895405137-61cf7ac6b67f?auto=format&fit=crop&w=1200&q=80", alt: "Family-style spread" },
  { src: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1200&q=80", alt: "Chef plating a dish" },
  { src: "https://images.unsplash.com/photo-1481931098730-318b6f776db0?auto=format&fit=crop&w=1200&q=80", alt: "The kitchen, mid-service" },
];

export function Gallery() {
  return (
    <FadeInSection
      id="gallery"
      className="py-20 md:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <motion.div variants={itemVariants} className="flex items-end justify-between gap-6 mb-10 md:mb-14">
          <div>
            <div className="eyebrow text-sage-dark mb-4">In the room</div>
            <h2 className="heading-lg text-ink max-w-xl">
              An evening, told <span className="italic font-normal text-terracotta">eight ways.</span>
            </h2>
          </div>
          <p className="hidden md:block text-sm text-ink-muted max-w-xs">
            Drag, swipe, scroll — the room as we see it.
          </p>
        </motion.div>
      </div>

      <motion.div
        variants={itemVariants}
        className="flex gap-4 md:gap-6 overflow-x-auto no-scrollbar snap-x-mandatory cursor-grab active:cursor-grabbing px-5 sm:px-8 lg:px-16 pb-2"
      >
        {images.map((img, i) => (
          <div
            key={img.src}
            className="snap-start shrink-0 w-[78vw] sm:w-[52vw] md:w-[38vw] lg:w-[28vw] aspect-[4/5] relative rounded-card overflow-hidden border border-sage/40 bg-cream-deep"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              draggable={false}
              sizes="(max-width: 640px) 78vw, (max-width: 1024px) 38vw, 28vw"
              className="object-cover select-none"
              priority={i < 2}
            />
          </div>
        ))}
        <div className="shrink-0 w-5 sm:w-8 lg:w-16" aria-hidden />
      </motion.div>
    </FadeInSection>
  );
}
