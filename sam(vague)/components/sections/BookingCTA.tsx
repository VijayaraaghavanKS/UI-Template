"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle, Mail, Loader2, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import type { ClinicContent } from "@/lib/content";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(7, "Please enter a valid phone"),
  date: z.string().min(1, "Pick a preferred date"),
  service: z.string().min(1, "Choose a service"),
});
type FormValues = z.infer<typeof schema>;

export function BookingCTA({ clinic }: { clinic: ClinicContent }) {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (_data: FormValues) => {
    setState("loading");
    await new Promise((r) => setTimeout(r, 900));
    setState("done");
    reset();
    setTimeout(() => setState("idle"), 4000);
  };

  return (
    <section
      id="book"
      className="relative isolate overflow-hidden bg-[var(--ink)] py-24 text-[var(--canvas)] md:py-32"
    >
      <div className="field idle absolute inset-0 -z-10 opacity-40" aria-hidden />

      <Container className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <Reveal>
          <p className="eyebrow text-[var(--canvas)]/60 mb-4">13 / Book a visit</p>
          <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] tracking-tight">
            One form.
            <br />
            <span className="display-italic text-[var(--signal-2)]">
              Sixty seconds.
            </span>
          </h2>
          <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-[var(--canvas)]/80">
            Tell us the basics. We confirm by text within an hour and verify your insurance before you arrive.
          </p>

          <div className="mt-10 grid gap-px border-t border-[var(--canvas)]/20 text-[0.92rem]">
            <ContactRow icon={<Phone size={14} strokeWidth={1.6} />} label="Call" value={clinic.phone} href={`tel:${clinic.phone}`} />
            <ContactRow
              icon={<MessageCircle size={14} strokeWidth={1.6} />}
              label="WhatsApp"
              value={clinic.whatsapp}
              href={`https://wa.me/${clinic.whatsapp.replace(/\D/g, "")}`}
            />
            <ContactRow icon={<Mail size={14} strokeWidth={1.6} />} label="Email" value={clinic.email} href={`mailto:${clinic.email}`} />
          </div>
        </Reveal>

        <motion.form
          onSubmit={handleSubmit(onSubmit)}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="border border-[var(--canvas)]/20 bg-[var(--canvas)] p-7 text-[var(--ink)] md:p-9"
        >
          <p className="eyebrow mb-6">New patient intake</p>
          <div className="grid gap-5">
            <Field label="Full name" error={errors.name?.message}>
              <input type="text" autoComplete="name" {...register("name")} className="field-input" />
            </Field>
            <Field label="Phone" error={errors.phone?.message}>
              <input type="tel" autoComplete="tel" {...register("phone")} className="field-input" />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Preferred date" error={errors.date?.message}>
                <input type="date" {...register("date")} className="field-input" />
              </Field>
              <Field label="Service" error={errors.service?.message}>
                <select {...register("service")} className="field-input" defaultValue="">
                  <option value="" disabled>
                    Select
                  </option>
                  {clinic.services.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
          </div>

          <Button type="submit" size="lg" disabled={state !== "idle"} className="mt-7 w-full">
            <AnimatePresence mode="wait">
              {state === "idle" && (
                <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  Request appointment
                </motion.span>
              )}
              {state === "loading" && (
                <motion.span key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-2">
                  <Loader2 size={14} className="animate-spin" /> Sending
                </motion.span>
              )}
              {state === "done" && (
                <motion.span key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-2">
                  <Check size={14} /> Sent. We will text you within the hour.
                </motion.span>
              )}
            </AnimatePresence>
          </Button>

          <p className="mt-4 text-center text-[0.72rem] text-[var(--ink-mute)]">
            HIPAA-aware. We never share your information. Insurance verified before your first visit.
          </p>
        </motion.form>
      </Container>

      <style>{`
        .field-input {
          width: 100%;
          padding: 0.78rem 0.95rem;
          background: var(--paper-tile);
          border: 1px solid var(--line);
          border-radius: 2px;
          transition: border-color .2s, box-shadow .2s;
          font-size: 0.92rem;
          color: var(--ink);
          font-family: inherit;
        }
        .field-input:focus {
          outline: none;
          border-color: var(--ink);
          box-shadow: 0 0 0 2px var(--ink);
        }
      `}</style>
    </section>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-[var(--canvas)]/20 py-4 text-[var(--canvas)]/85 transition-colors hover:text-[var(--canvas)]"
    >
      <span className="grid h-9 w-9 place-items-center border border-[var(--canvas)]/30 transition-colors group-hover:border-[var(--canvas)]">
        {icon}
      </span>
      <span className="mono text-[0.72rem] uppercase tracking-[0.14em] text-[var(--canvas)]/50">{label}</span>
      <span className="mono text-right text-[0.88rem]">{value}</span>
    </a>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mono mb-2 block text-[0.7rem] uppercase tracking-[0.14em] text-[var(--ink-mute)]">
        {label}
      </span>
      {children}
      {error && <span className="mt-1.5 block text-[0.78rem] text-[var(--warn)]">{error}</span>}
    </label>
  );
}
