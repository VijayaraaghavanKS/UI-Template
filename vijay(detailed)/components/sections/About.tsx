"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FadeInSection, itemVariants } from "@/components/ui/section";

// Specific dates, specific farms — no vague "farm-fresh seasonal local" trio.
const stats = [
  { value: "10", suffix: "yrs", label: "On Lavelle Crescent since the 2014 monsoon" },
  { value: "4×", suffix: "", label: "The menu turns four times a year" },
  { value: "63", suffix: "km", label: "Average distance from kitchen to farm" },
];

export function About() {
  return (
    <FadeInSection
      id="about"
      className="py-24 md:py-40 px-5 sm:px-10 lg:px-20 mx-auto max-w-[1400px]"
    >
      <div className="grid md:grid-cols-12 gap-10 md:gap-14 items-start">
        {/* Editorial chapter mark + section number — left column */}
        <motion.aside variants={itemVariants} className="md:col-span-3">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-saffron text-[0.7rem] tracking-[0.24em] tabular-nums">02</span>
            <span className="block h-px w-12 bg-ivory/20" />
          </div>
          <div className="eyebrow text-ivory-muted">The kitchen</div>
        </motion.aside>

        {/* Photography — full-bleed tall portrait, hairline border. */}
        <motion.div
          variants={itemVariants}
          className="md:col-span-4 relative aspect-[3/4] w-full overflow-hidden border border-ivory/[0.07]"
        >
          <Image
            src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1400&q=85"
            alt="Aarav at the pass, mid-service"
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        </motion.div>

        {/* Long-form column — editorial single column, drop-cap on first paragraph. */}
        <motion.div variants={itemVariants} className="md:col-span-5">
          <h2 className="heading-lg text-ivory">
            A bungalow,
            <br />
            <span className="italic text-saffron">two cooks,</span>
            <br />
            ten Septembers.
          </h2>

          <div className="mt-9 space-y-6 text-ivory-muted text-[1.0625rem] leading-[1.75]">
            <p className="first-letter:font-display first-letter:text-5xl first-letter:float-left first-letter:mr-3 first-letter:leading-[0.85] first-letter:mt-1 first-letter:text-saffron">
              We opened in the monsoon of 2014, in a converted colonial bungalow
              off Lavelle Road that had been empty for two years. The idea was
              small and stubborn. Cook Indian food the way our grandmothers did.
              Slowly. By hand. Only with what the season makes good.
            </p>
            <p>
              The menu turns four times a year. Some dishes you will only find
              for six weeks. We are alright with that. So are the regulars who
              eat with us every Tuesday.
            </p>
            <p>
              The kitchen is Aarav&apos;s. The garden notes and the wine list are
              Sneha&apos;s. The rest of us are still learning.
            </p>
          </div>

          {/* Stats — inline editorial, NOT three-feature-cards. */}
          <motion.dl
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
            }}
            className="mt-12 border-t border-ivory/[0.08] divide-y divide-ivory/[0.06]"
          >
            {stats.map((s) => (
              <motion.div
                key={s.label}
                variants={itemVariants}
                className="flex items-baseline gap-6 py-5"
              >
                <dt className="font-display text-5xl text-ivory tabular-nums leading-none flex items-baseline">
                  {s.value}
                  {s.suffix && (
                    <span className="text-saffron text-2xl ml-1 italic">
                      {s.suffix}
                    </span>
                  )}
                </dt>
                <dd className="text-sm md:text-[0.95rem] text-ivory-muted">
                  {s.label}
                </dd>
              </motion.div>
            ))}
          </motion.dl>
        </motion.div>
      </div>
    </FadeInSection>
  );
}
