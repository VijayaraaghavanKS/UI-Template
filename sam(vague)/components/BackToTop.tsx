"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const ratio = h.scrollTop / (h.scrollHeight - h.clientHeight);
      setShow(ratio > 0.6);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-24 right-5 z-50 grid h-10 w-10 place-items-center rounded-[2px] border border-[var(--ink)] bg-[var(--canvas)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--canvas)] transition-colors md:bottom-6"
          aria-label="Back to top"
        >
          <ArrowUp size={16} strokeWidth={1.6} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
