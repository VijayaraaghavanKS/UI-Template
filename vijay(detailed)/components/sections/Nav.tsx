"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { cn, EASE } from "@/lib/utils";

const links = [
  { label: "Menu", href: "#menu", n: "01" },
  { label: "Story", href: "#about", n: "02" },
  { label: "Room", href: "#gallery", n: "03" },
  { label: "Visit", href: "#visit", n: "04" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-editorial",
        scrolled
          ? "bg-ember-deep/85 backdrop-blur-md border-b border-ivory/[0.06]"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 lg:px-20 h-16 md:h-[80px] flex items-center justify-between">
        <a
          href="#top"
          className="font-display text-xl md:text-[1.65rem] text-ivory tracking-tight leading-none"
        >
          Saffron <span className="italic text-saffron">&amp;</span> Stone
        </a>

        <nav className="hidden md:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "text-[0.78rem] uppercase tracking-[0.18em] transition-colors duration-500 ease-editorial relative group flex items-baseline gap-2",
                "text-ivory-muted hover:text-ivory"
              )}
            >
              <span className="text-saffron text-[0.6rem] tabular-nums opacity-70">{l.n}</span>
              <span>{l.label}</span>
              <span className="absolute -bottom-2 left-0 h-px w-0 bg-saffron transition-all duration-500 ease-editorial group-hover:w-full" />
            </a>
          ))}
        </nav>

        <a
          href="#reserve"
          className={cn(buttonVariants({ variant: "primary", size: "sm" }), "hidden md:inline-flex")}
        >
          Hold a table
        </a>

        <button
          aria-label="Open menu"
          className="md:hidden p-2 -mr-2 text-ivory"
          onClick={() => setOpen(true)}
        >
          <Menu className="size-6" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="fixed inset-0 z-[60] bg-ember-deep"
          >
            <div className="flex items-center justify-between px-5 h-16 border-b border-ivory/[0.08]">
              <span className="font-display text-xl text-ivory">
                Saffron <span className="italic text-saffron">&amp;</span> Stone
              </span>
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="p-2 -mr-2 text-ivory"
              >
                <X className="size-6" />
              </button>
            </div>
            <motion.nav
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
              }}
              className="flex flex-col px-6 pt-10"
            >
              {links.map((l) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.7, ease: EASE },
                    },
                  }}
                  className="font-display text-5xl py-4 border-b border-ivory/[0.08] text-ivory flex items-baseline gap-4"
                >
                  <span className="text-saffron text-base">{l.n}</span>
                  <span>{l.label}</span>
                </motion.a>
              ))}
              <a
                href="#reserve"
                onClick={() => setOpen(false)}
                className={cn(
                  buttonVariants({ variant: "primary", size: "lg" }),
                  "w-full mt-12"
                )}
              >
                Hold a table
              </a>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
