"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/Reveal";
import type { ClinicContent, Doctor } from "@/lib/content";

function DoctorCard({ d, i }: { d: Doctor; i: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="group relative flex flex-col"
    >
      <div className="relative aspect-[4/5] overflow-hidden border border-[var(--line)] bg-[var(--paper-tile)]">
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
        <span className="mono absolute left-3 top-3 rounded-[2px] bg-[var(--ink)]/80 px-2 py-1 text-[0.65rem] uppercase tracking-[0.12em] text-[var(--canvas)]">
          {String(i + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="display text-[1.6rem] leading-[1.05] tracking-tight">
            {d.name}
          </h3>
          <p className="mt-1.5 text-[0.88rem] text-[var(--ink-2)]">{d.specialty}</p>
          <p className="mono mt-1 text-[0.72rem] uppercase tracking-[0.12em] text-[var(--ink-mute)]">
            {d.credentials}
          </p>
        </div>
        <a
          href="#book"
          aria-label={`Book with ${d.name}`}
          className="grid h-9 w-9 flex-none place-items-center border border-[var(--line)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--canvas)] hover:border-[var(--ink)]"
        >
          <ArrowUpRight size={14} />
        </a>
      </div>
    </motion.div>
  );
}

export function Doctors({ clinic }: { clinic: ClinicContent }) {
  return (
    <section id="doctors" className="bg-[var(--canvas)] py-24 md:py-32 hairline-t">
      <Container>
        <Reveal className="mb-14 grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <p className="eyebrow mb-4">04 / The team</p>
            <h2 className="display text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.02] tracking-tight">
              Three dentists.
              <br />
              <span className="display-italic text-[var(--signal)]">
                One file on you.
              </span>
            </h2>
          </div>
          <p className="text-[1.02rem] leading-relaxed text-[var(--ink-2)] lg:max-w-md">
            Every visit, every x-ray, every note lives on a single record so the
            person treating you today has read what the person treating you in
            2019 wrote.
          </p>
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
