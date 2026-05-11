"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export function FloatingCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-medium text-bg shadow-[0_18px_40px_-12px_rgba(14,77,69,0.5)] md:hidden"
        >
          <span className="h-2 w-2 rounded-full bg-accent" />
          Book a visit
        </motion.a>
      )}
    </AnimatePresence>
  );
}
