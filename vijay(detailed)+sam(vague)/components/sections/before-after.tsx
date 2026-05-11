// Section: Before & After (interactive slider)
// Adapt: any "transformation" service can use this — boutique room redesign,
// restaurant kitchen renovation, hair salon, etc. Swap image pairs and labels.

"use client";

import Image from "next/image";
import { useInView, useMotionValue, animate } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Pair = { before: string; after: string; label: string };

const pairs: Pair[] = [
  {
    label: "Veneers · 8 teeth",
    before:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=80",
    after:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80"
  },
  {
    label: "Whitening · 1 session",
    before:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80",
    after:
      "https://images.unsplash.com/photo-1581585099522-f6ac2efe9b9b?auto=format&fit=crop&w=1200&q=80"
  },
  {
    label: "Invisalign · 11 months",
    before:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=80",
    after:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80"
  },
  {
    label: "Implant · single tooth",
    before:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80",
    after:
      "https://images.unsplash.com/photo-1581585099522-f6ac2efe9b9b?auto=format&fit=crop&w=1200&q=80"
  }
];

export function BeforeAfter() {
  const [idx, setIdx] = useState(0);
  const [pct, setPct] = useState(50);
  const wrapRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(50);
  const inView = useInView(wrapRef, { once: true, margin: "-15% 0px" });
  const dragging = useRef(false);

  useEffect(() => {
    const unsub = x.on("change", (n) => setPct(n));
    return () => unsub();
  }, [x]);

  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const controls = animate(x, 50, {
      from: 100,
      duration: reduce ? 0 : 1.2,
      ease: [0.22, 1, 0.36, 1]
    });
    return () => controls.stop();
  }, [inView, x]);

  const setFromClient = (clientX: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    x.set(Math.max(0, Math.min(100, pct)));
  };

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!dragging.current) return;
      setFromClient(e.clientX);
    };
    const onUp = () => (dragging.current = false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <section className="section">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="eyebrow">Before &amp; after</p>
            <h2 className="display-2 mt-4 font-serif">
              The work speaks{" "}
              <span className="font-serif-italic text-brand">for itself</span>.
            </h2>
          </div>
          <p className="max-w-sm text-ink-soft">
            Drag the handle. Every result is real, used with patient consent.
          </p>
        </div>

        <div
          ref={wrapRef}
          className="relative mt-12 aspect-[16/10] w-full select-none overflow-hidden rounded-lg border border-line bg-bg-alt"
          style={{ cursor: "ew-resize" }}
          onPointerDown={(e) => {
            dragging.current = true;
            setFromClient(e.clientX);
          }}
        >
          {/* After (base) */}
          <Image
            src={pairs[idx].after}
            alt="After"
            fill
            sizes="(min-width: 768px) 1200px, 100vw"
            className="object-cover"
          />
          {/* Before (clipped) */}
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
          >
            <Image
              src={pairs[idx].before}
              alt="Before"
              fill
              sizes="(min-width: 768px) 1200px, 100vw"
              className="object-cover"
            />
          </div>

          {/* Labels */}
          <span className="absolute left-5 top-5 rounded-full bg-bg/90 px-3 py-1 text-xs font-medium text-ink shadow-card backdrop-blur">
            Before
          </span>
          <span className="absolute right-5 top-5 rounded-full bg-brand px-3 py-1 text-xs font-medium text-bg shadow-card">
            After
          </span>
          <span className="absolute bottom-5 left-5 rounded-full bg-bg/90 px-3 py-1 text-xs text-ink-soft shadow-card backdrop-blur">
            {pairs[idx].label}
          </span>

          {/* Divider line */}
          <div
            className="absolute inset-y-0 w-px bg-bg"
            style={{ left: `${pct}%`, boxShadow: "0 0 0 1px rgba(15,27,26,0.1)" }}
          />
          {/* Handle */}
          <div
            className="absolute top-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-bg shadow-[0_8px_24px_-6px_rgba(14,77,69,0.5)]"
            style={{ left: `${pct}%`, cursor: "ew-resize" }}
            aria-label="Drag to compare"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path
                d="M7 4L3 9L7 14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M11 4L15 9L11 14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {pairs.map((p, i) => (
            <button
              key={p.label}
              onClick={() => setIdx(i)}
              className={`group relative aspect-[16/10] overflow-hidden rounded-sm border transition-all ${
                i === idx
                  ? "border-brand ring-2 ring-brand/20"
                  : "border-line hover:border-ink/30"
              }`}
            >
              <Image
                src={p.after}
                alt={p.label}
                fill
                sizes="200px"
                className="object-cover"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent px-3 py-2 text-left text-xs text-bg">
                {p.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

