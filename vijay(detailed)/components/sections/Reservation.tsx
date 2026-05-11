"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { FadeInSection, itemVariants } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { cn, EASE } from "@/lib/utils";

const fieldClass =
  "w-full bg-transparent border-b border-ink/20 focus:border-terracotta focus:outline-none py-3 text-ink placeholder:text-ink-muted/60 transition-colors duration-300 font-sans";

export function Reservation() {
  const [sent, setSent] = useState(false);

  return (
    <FadeInSection id="reserve" className="py-20 md:py-32 px-5 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-3xl">
        <motion.div variants={itemVariants} className="text-center max-w-2xl mx-auto">
          <div className="eyebrow text-sage-dark mb-4">Reservations</div>
          <h2 className="heading-lg text-ink">
            Hold a table <span className="italic font-normal text-terracotta">in the bungalow.</span>
          </h2>
          <p className="mt-5 text-ink-muted text-base md:text-lg">
            We confirm every booking by phone within an hour. For parties of seven
            or more, please call us directly.
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="mt-14 md:mt-16">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="confirm"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="rounded-card border border-sage/30 bg-sage/10 p-8 md:p-10 text-center"
              >
                <div className="mx-auto size-12 rounded-full bg-sage text-cream flex items-center justify-center mb-5">
                  <Check className="size-5" />
                </div>
                <h3 className="font-display text-2xl md:text-3xl text-ink">
                  Thank you. We'll be in touch shortly.
                </h3>
                <p className="mt-3 text-ink-muted">
                  Our host will ring you within the hour to confirm. Looking forward
                  to having you at the table.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-6 text-sm text-terracotta hover:text-terracotta-dark underline underline-offset-4"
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
                className="space-y-7 md:space-y-8"
              >
                <div className="grid sm:grid-cols-2 gap-7">
                  <Field label="Name">
                    <input required type="text" placeholder="Your full name" className={cn(fieldClass)} />
                  </Field>
                  <Field label="Phone">
                    <input required type="tel" placeholder="+91" className={cn(fieldClass)} />
                  </Field>
                </div>

                <div className="grid sm:grid-cols-3 gap-7">
                  <Field label="Date">
                    <input required type="date" className={cn(fieldClass)} />
                  </Field>
                  <Field label="Time">
                    <input required type="time" defaultValue="19:30" className={cn(fieldClass)} />
                  </Field>
                  <Field label="Party size">
                    <select required defaultValue="2" className={cn(fieldClass, "appearance-none")}>
                      {Array.from({ length: 6 }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "guest" : "guests"}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field label="Anything we should know?">
                  <textarea
                    rows={3}
                    placeholder="Birthdays, allergies, a quiet corner — tell us anything."
                    className={cn(fieldClass, "resize-none")}
                  />
                </Field>

                <div className="pt-2">
                  <Button type="submit" size="lg" className="w-full sm:w-auto sm:min-w-[260px]">
                    Request reservation
                  </Button>
                  <p className="mt-4 text-xs text-ink-muted">
                    By submitting, you agree we may contact you on the number provided.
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
      <span className="eyebrow text-ink-muted mb-1 block">{label}</span>
      {children}
    </label>
  );
}
