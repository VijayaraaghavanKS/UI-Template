"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  return (
    <motion.div
      aria-hidden
      className="fixed right-0 top-0 z-[60] h-screen w-[2px] origin-top bg-[var(--brand-primary)]"
      style={{ scaleY }}
    />
  );
}
