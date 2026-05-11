"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Phone, Calendar, ShieldCheck, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import type { ClinicContent } from "@/lib/content";

/**
 * Signature motion move: cursor-influenced ambient gradient field
 * (CSS custom-property + mousemove → @property animated radial gradients).
 * Pattern reference: Forward / One Medical / Function Health 2026 hero treatments.
 * Pairs with a word-by-word headline mask reveal.
 */
const HEADLINE_LINE_1 = "Dental care that";
const HEADLINE_LINE_2_ITALIC = "respects your time.";
// Note: rendered as two-line headline with the italic line in --signal.

export function Hero({ clinic }: { clinic: ClinicContent }) {
  const reduce = useReducedMotion();
  const fieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduce) return;
    const el = fieldRef.current;
    if (!el) return;

    let raf = 0;
    let targetX = 50;
    let targetY = 35;
    let currentX = 50;
    let currentY = 35;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      targetX = ((e.clientX - r.left) / r.width) * 100;
      targetY = ((e.clientY - r.top) / r.height) * 100;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      el.style.setProperty("--field-x", `${currentX}%`);
      el.style.setProperty("--field-y", `${currentY}%`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [reduce]);

  const words1 = HEADLINE_LINE_1.split(" ");
  const words2 = HEADLINE_LINE_2_ITALIC.split(" ");

  return (
    <section className="relative isolate overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
      {/* Cursor-followed ambient field */}
      <div
        ref={fieldRef}
        className={`field ${reduce ? "" : "idle"}`}
        aria-hidden
      />

      <Container className="relative grid items-end gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          {/* Eyebrow row — clinical, signal-dense, mono */}
          <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="eyebrow flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--signal)]" />
              Now accepting new patients
            </span>
            <span className="eyebrow text-[var(--ink-mute)]/70">
              Portland, OR · est. {2026 - clinic.rating.years}
            </span>
          </div>

          <h1 className="display text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.98] tracking-tight">
            <span className="block">
              {words1.map((w, i) => (
                <span key={i} className="word-mask mr-[0.18em]">
                  <span
                    style={{
                      animationDelay: reduce ? "0s" : `${0.08 + i * 0.06}s`,
                    }}
                  >
                    {w}
                  </span>
                </span>
              ))}
            </span>
            <span className="block display-italic text-[var(--signal)]">
              {words2.map((w, i) => (
                <span key={i} className="word-mask mr-[0.18em]">
                  <span
                    style={{
                      animationDelay: reduce
                        ? "0s"
                        : `${0.08 + (words1.length + i) * 0.06}s`,
                    }}
                  >
                    {w}
                  </span>
                </span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.6,
              delay: reduce ? 0 : 0.08 + (words1.length + words2.length) * 0.06 + 0.2,
            }}
            className="mt-8 max-w-[36rem] text-[1.05rem] leading-relaxed text-[var(--ink-2)] md:text-[1.15rem]"
          >
            {clinic.tagline}
          </motion.p>

          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: reduce ? 0 : 0.08 + (words1.length + words2.length) * 0.06 + 0.35,
            }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <LinkButton href="#book" size="lg">
              <Calendar size={16} /> Book a visit
            </LinkButton>
            <LinkButton href={`tel:${clinic.phone}`} variant="secondary" size="lg">
              <Phone size={16} /> {clinic.phone}
            </LinkButton>
          </motion.div>

          {/* Trust strip — concrete, hairline-divided */}
          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.6,
              delay: reduce ? 0 : 0.08 + (words1.length + words2.length) * 0.06 + 0.55,
            }}
            className="mt-12 grid grid-cols-3 gap-px hairline-t hairline-b border-[var(--line)] pt-5"
            style={{ borderTopWidth: "1px", borderBottomWidth: "1px" }}
          >
            <TrustItem
              icon={<Star size={14} className="fill-[var(--ink)]" />}
              label="Google rating"
              value={`${clinic.rating.score} · ${clinic.rating.count.toLocaleString()}`}
            />
            <TrustItem
              icon={<ShieldCheck size={14} />}
              label="Years in practice"
              value={`${clinic.rating.years}`}
            />
            <TrustItem
              icon={<Calendar size={14} />}
              label="Next available"
              value="Tomorrow, 2:15 PM"
            />
          </motion.div>
        </div>

        <div className="relative">
          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-tile)] border border-[var(--line)] bg-[var(--paper-tile)]"
          >
            <Image
              src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1200&q=80"
              alt="Operatory at Vivo Dental"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/30 via-transparent to-transparent" />

            {/* Image caption — operatory address tag */}
            <div className="absolute left-4 bottom-4 right-4 flex items-end justify-between text-[0.7rem] text-[var(--canvas)] mono">
              <span>OP. 03 / VIVO PORTLAND</span>
              <span>45.521° N</span>
            </div>
          </motion.div>

          {/* Live-status card — pinned, hairline */}
          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: reduce ? 0 : 0.9 }}
            className="absolute -left-4 -bottom-6 hidden w-[18rem] tile p-4 md:block"
          >
            <p className="eyebrow mb-2">Today’s clinic</p>
            <div className="flex items-baseline justify-between text-sm">
              <span className="font-medium">Open until</span>
              <span className="mono">18:00 PT</span>
            </div>
            <div className="mt-2 flex items-baseline justify-between text-sm">
              <span className="text-[var(--ink-mute)]">Emergency line</span>
              <span className="mono text-[var(--signal)]">24 / 7</span>
            </div>
            <div className="mt-3 hairline-t pt-3 text-xs text-[var(--ink-mute)]">
              Insurance verified before your first visit.
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

function TrustItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-col gap-1 pr-4">
      <span className="eyebrow flex items-center gap-1.5 normal-case tracking-[0.12em]">
        {icon}
        {label}
      </span>
      <span className="text-[0.95rem] font-medium text-[var(--ink)]">{value}</span>
    </div>
  );
}
