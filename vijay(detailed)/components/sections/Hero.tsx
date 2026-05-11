"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ChevronDown } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn, EASE } from "@/lib/utils";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden"
    >
      <motion.div style={{ scale, y }} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=2400&q=80"
          alt="A moody plated tasting dish"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/10"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/40 to-transparent" />

      <div className="relative z-10 h-full flex flex-col justify-end pb-24 md:pb-32 px-5 sm:px-8 lg:px-16">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.2 }}
            className="eyebrow text-cream/85 mb-5 md:mb-7"
          >
            Est. 2014 · Bengaluru
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.35 }}
            className="heading-xl text-cream max-w-[14ch]"
          >
            Slow food, <span className="italic font-normal text-terracotta-soft">told</span> in three courses.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.6 }}
            className="mt-6 md:mt-8 max-w-xl text-cream/85 text-base md:text-lg leading-relaxed"
          >
            A neighbourhood kitchen plating seasonal Indian cooking with patience,
            heat, and a quiet point of view. Open six evenings a week.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.8 }}
            className="mt-9 md:mt-12 flex flex-col sm:flex-row gap-3 sm:gap-4"
          >
            <a
              href="#reserve"
              className={cn(buttonVariants({ variant: "primary", size: "lg" }))}
            >
              Reserve a table
            </a>
            <a
              href="#menu"
              className={cn(buttonVariants({ variant: "ghostLight", size: "lg" }))}
            >
              View the menu
            </a>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 1.4 }}
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-cream/70 hover:text-cream transition-colors"
      >
        <span className="eyebrow text-[10px]">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="size-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
