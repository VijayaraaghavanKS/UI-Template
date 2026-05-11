"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import type { ClinicContent } from "@/lib/content";

const links = [
  { href: "#services", label: "Services" },
  { href: "#doctors", label: "Doctors" },
  { href: "#about", label: "Practice" },
  { href: "#gallery", label: "Results" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Visit" },
];

export function Nav({ clinic }: { clinic: ClinicContent }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        solid
          ? "bg-[color-mix(in_oklab,var(--canvas)_88%,transparent)] backdrop-blur-md hairline-b"
          : "bg-transparent"
      }`}
    >
      <Container className="flex h-16 items-center justify-between md:h-[68px]">
        <a href="#" className="flex items-center gap-2.5">
          <Wordmark />
          <span className="text-[0.95rem] font-medium tracking-tight">{clinic.name}</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative text-[0.85rem] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-[var(--ink)] transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href={`tel:${clinic.phone}`}
            className="mono flex items-center gap-1.5 text-[0.78rem] text-[var(--ink-2)] hover:text-[var(--ink)]"
          >
            <Phone size={13} /> {clinic.phone}
          </a>
          <LinkButton href="#book" size="md">
            Book a visit
          </LinkButton>
        </div>

        <button
          className="md:hidden grid h-10 w-10 place-items-center rounded-[2px] border border-[var(--line)] bg-[var(--paper-tile)]"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <AnimatePresence initial={false} mode="wait">
            {open ? (
              <motion.span
                key="x"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <X size={18} />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <Menu size={18} />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-[var(--canvas)] hairline-t md:hidden"
          >
            <Container className="flex flex-col gap-3 py-6">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-[1.05rem] hairline-b py-2"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={`tel:${clinic.phone}`}
                className="mono mt-2 flex items-center gap-2 text-[0.85rem] text-[var(--ink-2)]"
              >
                <Phone size={14} /> {clinic.phone}
              </a>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* Custom wordmark — geometric monogram, not "Lucide icon in a circle". */
function Wordmark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden
      className="text-[var(--ink)]"
    >
      <rect x="0.5" y="0.5" width="27" height="27" rx="2" stroke="currentColor" />
      <path
        d="M7 7 L14 21 L21 7"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}
