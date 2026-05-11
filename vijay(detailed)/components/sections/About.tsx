"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { FadeInSection, itemVariants } from "@/components/ui/section";

const stats = [
  { value: "10", suffix: "yrs", label: "Cooking on Lavelle Road" },
  { value: "40+", suffix: "", label: "Seasonal dishes this year" },
  { value: "4.8", suffix: "★", label: "Across 1,200 Google reviews" },
];

export function About() {
  return (
    <FadeInSection
      id="about"
      className="py-20 md:py-32 px-5 sm:px-8 lg:px-16 mx-auto max-w-7xl"
    >
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 lg:gap-24 items-center">
        <motion.div
          variants={itemVariants}
          className="relative aspect-square w-full overflow-hidden rounded-card"
        >
          <Image
            src="https://images.unsplash.com/photo-1607013251379-e6eecfffe234?auto=format&fit=crop&w=1400&q=80"
            alt="Chef Aarav at the pass"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 ring-1 ring-inset ring-ink/5 rounded-card" />
        </motion.div>

        <motion.div variants={itemVariants}>
          <div className="eyebrow text-sage-dark mb-5">A kitchen, a year, a story</div>
          <h2 className="heading-lg text-ink">
            A kitchen with <span className="italic font-normal text-terracotta">a point of view.</span>
          </h2>
          <div className="mt-7 space-y-5 text-ink-soft text-base md:text-[1.05rem] leading-[1.75]">
            <p>
              We opened Saffron & Stone in the monsoon of 2014, in a converted
              colonial bungalow off Lavelle Road. The idea was small and stubborn:
              cook Indian food the way our grandmothers did — slowly, by hand, and
              only with what the season makes good.
            </p>
            <p>
              The menu changes four times a year. Some dishes you'll only find
              for six weeks. We're alright with that. So are our regulars.
            </p>
          </div>

          <motion.div
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
            }}
            className="grid grid-cols-3 gap-3 md:gap-4 mt-10"
          >
            {stats.map((s) => (
              <motion.div key={s.label} variants={itemVariants}>
                <Card>
                  <CardContent className="p-4 md:p-5">
                    <div className="font-display text-3xl md:text-4xl text-ink leading-none">
                      {s.value}
                      {s.suffix && (
                        <span className="text-terracotta text-2xl md:text-3xl ml-0.5">
                          {s.suffix}
                        </span>
                      )}
                    </div>
                    <div className="mt-2 text-xs md:text-[0.8rem] text-ink-muted leading-snug">
                      {s.label}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </FadeInSection>
  );
}
