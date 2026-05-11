"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/Reveal";
import type { ClinicContent, BeforeAfter as BA } from "@/lib/content";

function Slider({ item, index }: { item: BA; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [pulsed, setPulsed] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) setPulsed(true);
  }, [reduce]);

  const setFromClient = (clientX: number) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const p = ((clientX - r.left) / r.width) * 100;
    setPos(Math.max(2, Math.min(98, p)));
    setPulsed(true);
  };

  return (
    <div className="flex flex-col gap-3">
      <div
        ref={ref}
        role="img"
        aria-label={`Before and after: ${item.caption}`}
        className="relative aspect-[4/3] w-full select-none overflow-hidden border border-[var(--line)] rounded-[var(--radius-tile)]"
        onMouseMove={(e) => e.buttons === 1 && setFromClient(e.clientX)}
        onPointerDown={(e) => {
          (e.target as Element).setPointerCapture?.(e.pointerId);
          setFromClient(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons) setFromClient(e.clientX);
        }}
        onTouchMove={(e) => setFromClient(e.touches[0].clientX)}
      >
        <Image src={item.after} alt="" fill sizes="50vw" className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={item.before} alt="" fill sizes="50vw" className="object-cover" />
        </div>
        <div
          className="absolute inset-y-0 bg-[var(--canvas)]"
          style={{ left: `${pos}%`, width: "1px" }}
        />
        <motion.button
          aria-label="Drag to compare"
          onPointerDown={(e) => e.stopPropagation()}
          style={{ left: `${pos}%` }}
          animate={
            !pulsed && !reduce ? { x: [-3, 3, -3, 3, 0] } : { x: 0 }
          }
          transition={{ duration: 1.4, repeat: 0, delay: 0.4 + index * 0.2 }}
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-[2px] border border-[var(--ink)] bg-[var(--canvas)] cursor-ew-resize"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M8 6 L4 12 L8 18 M16 6 L20 12 L16 18" />
          </svg>
        </motion.button>
        <span className="mono absolute left-3 top-3 rounded-[2px] bg-[var(--ink)]/80 px-2 py-1 text-[0.65rem] uppercase tracking-[0.12em] text-[var(--canvas)]">
          Before
        </span>
        <span className="mono absolute right-3 top-3 rounded-[2px] bg-[var(--signal)] px-2 py-1 text-[0.65rem] uppercase tracking-[0.12em] text-[var(--canvas)]">
          After
        </span>
      </div>
      <div className="flex items-baseline justify-between">
        <p className="text-[0.92rem] text-[var(--ink-2)]">{item.caption}</p>
        <p className="mono text-[0.7rem] uppercase tracking-[0.12em] text-[var(--ink-mute)]">
          Case {String(index + 1).padStart(2, "0")}
        </p>
      </div>
    </div>
  );
}

export function BeforeAfter({ clinic }: { clinic: ClinicContent }) {
  return (
    <section id="gallery" className="py-24 md:py-32">
      <Container>
        <Reveal className="mb-14 grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <p className="eyebrow mb-4">05 / Real outcomes</p>
            <h2 className="display text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.02] tracking-tight">
              Patients,
              <br />
              <span className="display-italic text-[var(--signal)]">
                before and after.
              </span>
            </h2>
          </div>
          <p className="text-[1.02rem] leading-relaxed text-[var(--ink-2)] lg:max-w-md">
            Real patients, photographed in our chair, same lighting both shots.
            Drag the slider to see the change. Outcomes vary, and our consults
            include realistic case-by-case projections.
          </p>
        </Reveal>
        <div className="grid gap-8 md:grid-cols-2">
          {clinic.beforeAfter.map((b, i) => (
            <Slider key={i} item={b} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
