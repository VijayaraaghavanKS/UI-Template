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
      className="relative isolate overflow-hidden bg-[var(--ink)] py-24 text-white md:py-32"
    >
      <div className="mesh-bg absolute inset-0 -z-10 opacity-30" aria-hidden />
      <Container className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <Reveal>
          <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[var(--brand-secondary)]">
            Ready when you are
          </p>
          <h2 className="font-serif text-4xl leading-[1.05] md:text-6xl">
            Book your visit in under a minute.
          </h2>
          <p className="mt-5 max-w-lg text-lg text-white/75">
            Tell us the basics and we'll confirm your slot by text within an hour.
            No phone tag, no waiting room limbo.
          </p>

          <div className="mt-8 grid gap-3 text-sm">
            <a href={`tel:${clinic.phone}`} className="flex items-center gap-3 text-white/90 hover:text-white">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10">
                <Phone size={16} />
              </span>
              {clinic.phone}
            </a>
            <a
              href={`https://wa.me/${clinic.whatsapp.replace(/\D/g, "")}`}
              className="flex items-center gap-3 text-white/90 hover:text-white"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10">
                <MessageCircle size={16} />
              </span>
              WhatsApp us
            </a>
            <a href={`mailto:${clinic.email}`} className="flex items-center gap-3 text-white/90 hover:text-white">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10">
                <Mail size={16} />
              </span>
              {clinic.email}
            </a>
          </div>
        </Reveal>

        <motion.form
          onSubmit={handleSubmit(onSubmit)}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="rounded-[var(--radius-card)] bg-white p-7 text-[var(--ink)] shadow-[var(--shadow-lift)] md:p-8"
        >
          <div className="grid gap-4">
            <Field label="Full name" error={errors.name?.message}>
              <input
                type="text"
                autoComplete="name"
                {...register("name")}
                className="field-input"
              />
            </Field>
            <Field label="Phone" error={errors.phone?.message}>
              <input
                type="tel"
                autoComplete="tel"
                {...register("phone")}
                className="field-input"
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Preferred date" error={errors.date?.message}>
                <input type="date" {...register("date")} className="field-input" />
              </Field>
              <Field label="Service" error={errors.service?.message}>
                <select {...register("service")} className="field-input" defaultValue="">
                  <option value="" disabled>
                    Select…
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

          <Button
            type="submit"
            size="lg"
            disabled={state !== "idle"}
            className="mt-6 w-full"
          >
            <AnimatePresence mode="wait">
              {state === "idle" && (
                <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  Request appointment
                </motion.span>
              )}
              {state === "loading" && (
                <motion.span key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-2">
                  <Loader2 size={16} className="animate-spin" /> Sending…
                </motion.span>
              )}
              {state === "done" && (
                <motion.span key="done" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-2">
                  <Check size={16} /> Request sent — we'll text you shortly
                </motion.span>
              )}
            </AnimatePresence>
          </Button>

          <p className="mt-4 text-center text-xs text-[var(--ink-muted)]">
            By submitting, you agree to be contacted about your appointment. We
            never share your info. HIPAA-aware.
          </p>
        </motion.form>
      </Container>

      <style>{`
        .field-input {
          width: 100%;
          padding: 0.75rem 1rem;
          background: var(--surface);
          border: 1.5px solid color-mix(in oklab, var(--ink) 12%, transparent);
          border-radius: 12px;
          transition: border-color .2s, box-shadow .2s;
          font-size: 0.95rem;
        }
        .field-input:focus {
          outline: none;
          border-color: var(--brand-primary);
          box-shadow: 0 0 0 4px color-mix(in oklab, var(--brand-primary) 18%, transparent);
        }
      `}</style>
    </section>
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
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
        {label}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}
