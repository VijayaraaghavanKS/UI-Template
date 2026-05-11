// Section: Nav
// Adapt for restaurant/boutique: swap brand wordmark and anchor labels (e.g.
// Menu, Reservations, Story). The structure — sticky transparent → blurred
// cream on scroll, mobile sheet with staggered link reveal — works for any
// premium service brand.

"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Doctor", href: "#doctor" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" }
];

export function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const height = useTransform(scrollY, [0, 80], [88, 64]);

  useEffect(() => {
    const unsub = scrollY.on("change", (v) => setScrolled(v > 80));
    return () => unsub();
  }, [scrollY]);

  return (
    <>
      <motion.header
        style={{ height }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-300",
          scrolled
            ? "border-b border-line bg-bg/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="container flex h-full items-center justify-between">
          <a href="#top" className="group inline-flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-brand transition-transform group-hover:scale-125" />
            <span className="font-serif text-xl tracking-tight text-ink">
              Lumen <span className="font-serif-italic text-brand">Dental</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-ink-soft transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button asChild className="hidden md:inline-flex" size="pill">
              <a href="#contact">Book a visit</a>
            </Button>
            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-bg md:hidden"
          >
            <div className="container flex h-[88px] items-center justify-between">
              <span className="font-serif text-xl">Lumen Dental</span>
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <motion.nav
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.04 } }
              }}
              className="container mt-8 flex flex-col gap-1"
            >
              {links.map((l) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  variants={{
                    hidden: { opacity: 0, x: 24 },
                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
                    }
                  }}
                  className="border-b border-line py-5 font-serif text-3xl text-ink"
                >
                  {l.label}
                </motion.a>
              ))}
              <Button asChild className="mt-8" size="lg">
                <a href="#contact" onClick={() => setOpen(false)}>
                  Book a visit
                </a>
              </Button>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
