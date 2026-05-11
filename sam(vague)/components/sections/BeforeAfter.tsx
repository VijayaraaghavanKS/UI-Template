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
    <div
      ref={ref}
      role="img"
      aria-label={`Before and after: ${item.caption}`}
      className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-[var(--radius-card)] shadow-[var(--shadow-soft)]"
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
      <div className="absolute inset-y-0 bg-white/95" style={{ left: `${pos}%`, width: "2px" }} />
      <motion.button
        aria-label="Drag to compare"
        onPointerDown={(e) => e.stopPropagation()}
        style={{ left: `${pos}%` }}
        animate={
          !pulsed && !reduce
            ? { scale: [1, 1.08, 1, 1.08, 1] }
            : { scale: 1 }
        }
        transition={{ duration: 1.4, repeat: 0, delay: 0.4 + index * 0.2 }}
        className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 grid h-11 w-11 place-items-center rounded-full bg-white shadow-lg ring-1 ring-black/5 cursor-ew-resize"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 6 L4 12 L8 18 M16 6 L20 12 L16 18" />
        </svg>
      </motion.button>
      <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-xs text-white">
        Before
      </span>
      <span className="absolute right-3 top-3 rounded-full bg-[var(--brand-primary)] px-2.5 py-1 text-xs text-white">
        After
      </span>
      <p className="absolute inset-x-0 bottom-3 mx-auto w-max rounded-full bg-white/95 px-3 py-1 text-xs text-[var(--ink)] shadow">
        {item.caption}
      </p>
    </div>
  );
}

export function BeforeAfter({ clinic }: { clinic: ClinicContent }) {
  return (
    <section id="gallery" className="py-24 md:py-32">
      <Container>
        <Reveal className="mb-14 max-w-2xl">
          <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[var(--brand-primary)]">
            Real results
          </p>
          <h2 className="font-serif text-4xl leading-[1.05] md:text-5xl">
            Smiles, before and after.
          </h2>
          <p className="mt-4 text-[var(--ink-muted)]">
            Real patients. Real outcomes. Drag the handle to see the change.
          </p>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          {clinic.beforeAfter.map((b, i) => (
            <Slider key={i} item={b} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
