"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FadeInSection, itemVariants } from "@/components/ui/section";

// Each image carries a caption — handwritten-style annotation, no marketing fluff.
const frames = [
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=85", caption: "The room, 8:45 pm", n: "01" },
  { src: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1400&q=85", caption: "Course four, plated", n: "02" },
  { src: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&w=1400&q=85", caption: "The mortar before service", n: "03" },
  { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=85", caption: "The pan stays hot", n: "04" },
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85", caption: "The bar, golden hour", n: "05" },
  { src: "https://images.unsplash.com/photo-1565895405137-61cf7ac6b67f?auto=format&fit=crop&w=1400&q=85", caption: "Family-style, Sundays", n: "06" },
  { src: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1400&q=85", caption: "Aarav, finishing", n: "07" },
  { src: "https://images.unsplash.com/photo-1481931098730-318b6f776db0?auto=format&fit=crop&w=1400&q=85", caption: "The line, mid-service", n: "08" },
];

export function Gallery() {
  // Scroll-velocity-reactive subtle parallax — the rail drifts a touch as you scroll past.
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  return (
    <FadeInSection id="gallery" className="py-24 md:py-40 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 lg:px-20">
        <motion.div variants={itemVariants} className="grid md:grid-cols-12 gap-10 items-end mb-14 md:mb-20">
          <div className="md:col-span-3 flex items-center gap-3">
            <span className="text-saffron text-[0.7rem] tracking-[0.24em] tabular-nums">04</span>
            <span className="block h-px w-12 bg-ivory/20" />
            <span className="eyebrow text-ivory-muted">The room</span>
          </div>
          <div className="md:col-span-6">
            <h2 className="heading-lg text-ivory">
              Eight evenings,
              <br />
              <span className="italic text-saffron">told once.</span>
            </h2>
          </div>
          <p className="md:col-span-3 text-ivory-muted text-sm leading-[1.7]">
            Drag, swipe, or scroll. The camera moves on Tuesdays, when the
            kitchen is quietest.
          </p>
        </motion.div>
      </div>

      <motion.div ref={ref} variants={itemVariants} style={{ x }}>
        <div className="flex gap-5 md:gap-8 overflow-x-auto no-scrollbar snap-x-mandatory cursor-grab active:cursor-grabbing px-5 sm:px-10 lg:px-20 pb-3">
          {frames.map((f, i) => (
            <figure
              key={f.src}
              className="snap-start shrink-0 w-[78vw] sm:w-[52vw] md:w-[40vw] lg:w-[30vw] relative"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-ember-lacquer border border-ivory/[0.06] group">
                <Image
                  src={f.src}
                  alt={f.caption}
                  fill
                  draggable={false}
                  sizes="(max-width: 640px) 78vw, (max-width: 1024px) 40vw, 30vw"
                  className="object-cover select-none transition-transform duration-[1600ms] ease-editorial group-hover:scale-[1.04]"
                  priority={i < 2}
                />
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between">
                <span className="font-display italic text-ivory text-[1.05rem]">
                  {f.caption}
                </span>
                <span className="text-saffron text-[0.65rem] tracking-[0.22em] tabular-nums">
                  {f.n}
                </span>
              </figcaption>
            </figure>
          ))}
          <div className="shrink-0 w-5 sm:w-10 lg:w-20" aria-hidden />
        </div>
      </motion.div>
    </FadeInSection>
  );
}
