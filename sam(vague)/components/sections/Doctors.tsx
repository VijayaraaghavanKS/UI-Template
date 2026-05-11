"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useMotionValue, useTransform } from "framer-motion";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/Reveal";
import type { ClinicContent, Doctor } from "@/lib/content";

function DoctorCard({ d, i }: { d: Doctor; i: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useTransform(my, [-50, 50], [6, -6]);
  const ry = useTransform(mx, [-50, 50], [-6, 6]);

  const onMove = (e: React.MouseEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(e.clientX - r.left - r.width / 2);
    my.set(e.clientY - r.top - r.height / 2);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
    setHover(false);
  };

  return (
    <motion.div
      ref={ref}
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: i * 0.08 }}
      onMouseMove={onMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={onLeave}
      style={{
        rotateX: reduce ? 0 : rx,
        rotateY: reduce ? 0 : ry,
        transformStyle: "preserve-3d",
      }}
      className="group relative rounded-[var(--radius-card)] bg-white p-4 shadow-[var(--shadow-soft)]"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
        <Image
          src={d.photo}
          alt={d.name}
          fill
          sizes="(min-width:1024px) 28vw, 80vw"
          className={`object-cover transition-opacity duration-500 ${
            hover && d.photoSmile ? "opacity-0" : "opacity-100"
          }`}
        />
        {d.photoSmile && (
          <Image
            src={d.photoSmile}
            alt=""
            aria-hidden
            fill
            sizes="(min-width:1024px) 28vw, 80vw"
            className={`object-cover transition-opacity duration-500 ${
              hover ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
      </div>
      <div className="px-2 py-4">
        <h3 className="font-serif text-xl">{d.name}</h3>
        <p className="text-sm text-[var(--brand-primary)]">{d.specialty}</p>
        <p className="mt-1 text-xs text-[var(--ink-muted)]">{d.credentials}</p>
        <a
          href="#book"
          className="mt-3 inline-block text-sm font-medium underline-offset-4 hover:underline"
        >
          View profile →
        </a>
      </div>
    </motion.div>
  );
}

export function Doctors({ clinic }: { clinic: ClinicContent }) {
  return (
    <section id="doctors" className="py-24 md:py-32">
      <Container>
        <Reveal className="mb-14 max-w-2xl">
          <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[var(--brand-primary)]">
            The team
          </p>
          <h2 className="font-serif text-4xl leading-[1.05] md:text-5xl">
            Meet the people who'll be caring for you.
          </h2>
        </Reveal>

        <div className="flex gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-3 md:overflow-visible">
          {clinic.doctors.map((d, i) => (
            <div key={d.name} className="w-[80vw] flex-shrink-0 md:w-auto">
              <DoctorCard d={d} i={i} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
