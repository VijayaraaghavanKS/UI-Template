"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { FadeInSection, itemVariants } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { cn, EASE } from "@/lib/utils";

const fieldClass =
  "w-full bg-transparent border-b border-ivory/20 focus:border-saffron focus:outline-none py-3 text-ivory placeholder:text-ivory-quiet/70 transition-colors duration-300 font-sans text-[0.95rem]";

export function Reservation() {
  const [sent, setSent] = useState(false);

  return (
    <FadeInSection id="reserve" className="py-24 md:py-40 px-5 sm:px-10 lg:px-20 bg-ember-deep border-y border-ivory/[0.05]">
      <div className="mx-auto max-w-[1400px] grid lg:grid-cols-12 gap-12 lg:gap-20">
        {/* Left: editorial header column. */}
        <motion.div variants={itemVariants} className="lg:col-span-5">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-saffron text-[0.7rem] tracking-[0.24em] tabular-nums">07</span>
            <span className="block h-px w-12 bg-ivory/20" />
            <span className="eyebrow text-ivory-muted">Reservations</span>
          </div>
          <h2 className="heading-lg text-ivory">
            Hold a table.
            <br />
            <span className="italic text-saffron">We confirm by phone.</span>
          </h2>
          <p className="mt-7 text-ivory-muted text-base md:text-[1.05rem] leading-[1.75] max-w-md">
            Our host rings every booking within the hour. For seven or more,
            please call us directly. Those tables we arrange in the snug.
          </p>
          <p className="mt-6 text-[0.85rem] text-ivory-quiet leading-[1.7] max-w-md">
            +91 80 1234 5678 · WhatsApp answers fastest between 4 and 6 in the
            evening.
          </p>
        </motion.div>

        {/* Right: form, presented as a sequence of editorial lines. */}
        <motion.div variants={itemVariants} className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="confirm"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="border border-saffron/30 bg-saffron/[0.05] p-10 md:p-12"
              >
                <div className="size-12 border border-saffron text-saffron flex items-center justify-center mb-7">
                  <Check className="size-5" />
                </div>
                <h3 className="font-display text-3xl md:text-4xl text-ivory leading-tight">
                  Thank you.
                  <br />
                  <span className="italic text-saffron">Our host will ring.</span>
                </h3>
                <p className="mt-5 text-ivory-muted leading-[1.75]">
                  Within the hour. If you do not hear from us by then, the
                  number went to a quiet table. Ring back on +91 80 1234 5678.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-8 text-[0.78rem] text-saffron hover:text-saffron-warm tracking-[0.18em] uppercase underline underline-offset-[6px] decoration-saffron/40 hover:decoration-saffron transition-colors duration-500"
                >
                  Make another reservation
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-9"
              >
                <div className="grid sm:grid-cols-2 gap-9">
                  <Field label="Your name">
                    <input required type="text" placeholder="As we should greet you" className={cn(fieldClass)} />
                  </Field>
                  <Field label="Phone">
                    <input required type="tel" placeholder="+91" className={cn(fieldClass)} />
                  </Field>
                </div>

                <div className="grid sm:grid-cols-3 gap-9">
                  <Field label="Date">
                    <input required type="date" className={cn(fieldClass)} />
                  </Field>
                  <Field label="Time">
                    <input required type="time" defaultValue="19:30" className={cn(fieldClass)} />
                  </Field>
                  <Field label="Party">
                    <select required defaultValue="2" className={cn(fieldClass, "appearance-none")}>
                      {Array.from({ length: 6 }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n} className="bg-ember-deep text-ivory">
                          {n} {n === 1 ? "guest" : "guests"}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field label="Anything we should know">
                  <textarea
                    rows={3}
                    placeholder="Birthdays, allergies, a quiet corner. Tell us anything."
                    className={cn(fieldClass, "resize-none")}
                  />
                </Field>

                <div className="pt-3">
                  <Button type="submit" size="lg" className="w-full sm:w-auto sm:min-w-[280px]">
                    Send the request
                  </Button>
                  <p className="mt-5 text-xs text-ivory-quiet leading-[1.7]">
                    By submitting, you agree we may ring you on the number
                    provided.
                  </p>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </FadeInSection>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow text-ivory-quiet mb-2 block">{label}</span>
      {children}
    </label>
  );
}
