// Section: Contact / Book
// Adapt: form + info two-column works for any service brand. Restaurant:
// rename "preferred date" to "reservation date" and replace service select
// with party size. Hotel: nights, room type.

"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Check, Loader2, MapPin, Phone, Clock } from "lucide-react";
import { fadeUpSmall, stagger, viewport } from "@/lib/motion";
import { cn } from "@/lib/utils";

const services = [
  "General Checkup",
  "Teeth Whitening",
  "Invisalign",
  "Implants",
  "Kids Dentistry",
  "Cosmetic Veneers",
  "Not sure yet"
];

type Status = "idle" | "loading" | "done";

function Field({
  label,
  type = "text",
  name,
  required = false,
  textarea = false
}: {
  label: string;
  type?: string;
  name: string;
  required?: boolean;
  textarea?: boolean;
}) {
  const [val, setVal] = useState("");
  const [focused, setFocused] = useState(false);
  const active = focused || val.length > 0;
  const Tag: any = textarea ? "textarea" : "input";

  return (
    <label className="group relative block">
      <span
        className={cn(
          "pointer-events-none absolute left-4 origin-left transition-all duration-200",
          active
            ? "top-2 scale-[0.78] text-xs text-brand"
            : "top-1/2 -translate-y-1/2 text-base text-ink-soft",
          textarea && active && "top-3",
          textarea && !active && "top-5 translate-y-0"
        )}
      >
        {label}
        {required && <span className="text-brand"> *</span>}
      </span>
      <Tag
        type={type}
        name={name}
        required={required}
        rows={textarea ? 4 : undefined}
        value={val}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e: any) => setVal(e.target.value)}
        className={cn(
          "w-full rounded-md border border-line bg-bg px-4 pb-2 pt-6 text-ink transition-colors focus:border-brand focus:outline-none",
          textarea ? "min-h-[120px] resize-none pt-7" : "h-[60px]"
        )}
      />
    </label>
  );
}

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => {
      setStatus("done");
      setTimeout(() => setStatus("idle"), 2400);
    }, 1100);
  };

  return (
    <section id="contact" className="section">
      <div className="container grid gap-12 md:grid-cols-[1.1fr_1fr] md:gap-16">
        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.p variants={fadeUpSmall} className="eyebrow">
            Book a visit
          </motion.p>
          <motion.h2
            variants={fadeUpSmall}
            className="display-2 mt-4 font-serif text-balance"
          >
            Tell us when works.
          </motion.h2>
          <motion.p
            variants={fadeUpSmall}
            className="mt-4 text-ink-soft text-pretty"
          >
            We reply within four working hours, and confirm by SMS.
          </motion.p>

          <motion.form
            variants={fadeUpSmall}
            onSubmit={submit}
            className="mt-10 grid gap-4"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Full name" name="name" required />
              <Field label="Phone" type="tel" name="phone" required />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Preferred date" type="date" name="date" />
              <label className="relative block">
                <select
                  name="service"
                  defaultValue=""
                  className="h-[60px] w-full appearance-none rounded-md border border-line bg-bg px-4 pb-2 pt-6 text-ink focus:border-brand focus:outline-none"
                >
                  <option value="" disabled hidden></option>
                  {services.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                <span className="pointer-events-none absolute left-4 top-2 text-xs text-brand">
                  Service
                </span>
                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-soft">
                  ▾
                </span>
              </label>
            </div>
            <Field label="Anything we should know?" name="message" textarea />

            <button
              type="submit"
              disabled={status !== "idle"}
              className={cn(
                "relative mt-2 h-14 overflow-hidden rounded-full px-7 text-sm font-medium transition-colors",
                status === "done"
                  ? "bg-brand-2 text-bg"
                  : "bg-brand text-bg hover:bg-brand-2"
              )}
            >
              <span
                className={cn(
                  "absolute inset-0 flex items-center justify-center gap-2 transition-opacity duration-200",
                  status === "idle" ? "opacity-100" : "opacity-0"
                )}
              >
                Request appointment
              </span>
              <span
                className={cn(
                  "absolute inset-0 flex items-center justify-center transition-opacity duration-200",
                  status === "loading" ? "opacity-100" : "opacity-0"
                )}
              >
                <Loader2 className="h-5 w-5 animate-spin" />
              </span>
              <span
                className={cn(
                  "absolute inset-0 flex items-center justify-center gap-2 transition-opacity duration-200",
                  status === "done" ? "opacity-100" : "opacity-0"
                )}
              >
                <Check className="h-5 w-5" />
                Got it — we'll be in touch.
              </span>
            </button>
          </motion.form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-line bg-bg-alt">
            {/* TODO: replace with real Google Maps embed */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 20% 30%, rgba(14,77,69,0.18) 0%, transparent 40%), radial-gradient(circle at 80% 70%, rgba(232,184,110,0.18) 0%, transparent 40%), linear-gradient(180deg, rgba(15,27,26,0.04), rgba(15,27,26,0))"
              }}
            />
            <div className="absolute inset-0 grid grid-cols-8 grid-rows-6 opacity-30">
              {Array.from({ length: 48 }).map((_, i) => (
                <div key={i} className="border border-line" />
              ))}
            </div>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand text-bg shadow-[0_8px_24px_-6px_rgba(14,77,69,0.5)]">
                <MapPin className="h-5 w-5" />
              </span>
              <p className="mt-3 font-serif text-lg">Lumen Dental</p>
              <p className="text-sm text-ink-soft">Khan Market, New Delhi</p>
            </div>
          </div>

          <div className="grid gap-4 rounded-md border border-line bg-bg p-6">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 text-brand" strokeWidth={1.5} />
              <div>
                <p className="text-sm font-medium">Address</p>
                <p className="text-sm text-ink-soft">
                  12B Khan Market, New Delhi 110003
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-1 h-5 w-5 text-brand" strokeWidth={1.5} />
              <div>
                <p className="text-sm font-medium">Phone</p>
                <a
                  href="tel:+919000000000"
                  className="text-sm text-ink-soft underline-offset-2 hover:underline"
                >
                  +91 90000 00000
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-1 h-5 w-5 text-brand" strokeWidth={1.5} />
              <div>
                <p className="text-sm font-medium">Hours</p>
                <p className="text-sm text-ink-soft">
                  Mon – Sat, 9:30 AM – 7:00 PM · Closed Sundays
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
