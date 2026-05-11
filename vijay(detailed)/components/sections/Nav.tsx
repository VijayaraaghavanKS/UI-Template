"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { cn, EASE } from "@/lib/utils";

const links = [
  { label: "Menu", href: "#menu" },
  { label: "Story", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#visit" },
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
          ? "bg-cream/85 backdrop-blur-md border-b border-ink/5 shadow-[0_1px_0_rgba(31,27,22,0.04)]"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 h-16 md:h-20 flex items-center justify-between">
        <a
          href="#top"
          className={cn(
            "font-display text-xl md:text-2xl font-medium tracking-tight transition-colors",
            scrolled ? "text-ink" : "text-cream"
          )}
        >
          Saffron <span className="text-terracotta">&</span> Stone
        </a>

        <nav className="hidden md:flex items-center gap-9 absolute left-1/2 -translate-x-1/2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "text-sm tracking-wide transition-colors relative group",
                scrolled ? "text-ink-soft hover:text-ink" : "text-cream/85 hover:text-cream"
              )}
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-terracotta transition-all duration-500 ease-editorial group-hover:w-full" />
            </a>
          ))}
        </nav>

        <a
          href="#reserve"
          className={cn(buttonVariants({ variant: "primary", size: "sm" }), "hidden md:inline-flex")}
        >
          Reserve a table
        </a>

        <button
          aria-label="Open menu"
          className={cn(
            "md:hidden p-2 -mr-2",
            scrolled ? "text-ink" : "text-cream"
          )}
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
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-0 z-[60] bg-cream"
          >
            <div className="flex items-center justify-between px-5 h-16">
              <span className="font-display text-xl">
                Saffron <span className="text-terracotta">&</span> Stone
              </span>
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="p-2 -mr-2 text-ink"
              >
                <X className="size-6" />
              </button>
            </div>
            <motion.nav
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.06 } },
              }}
              className="flex flex-col gap-1 px-6 pt-8"
            >
              {links.map((l) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.6, ease: EASE },
                    },
                  }}
                  className="font-display text-4xl py-3 border-b border-ink/10"
                >
                  {l.label}
                </motion.a>
              ))}
              <a
                href="#reserve"
                onClick={() => setOpen(false)}
                className={cn(
                  buttonVariants({ variant: "primary", size: "lg" }),
                  "w-full mt-10"
                )}
              >
                Reserve a table
              </a>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
