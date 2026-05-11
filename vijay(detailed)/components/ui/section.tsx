"use client";

import { motion, type Variants } from "framer-motion";
import { cn, EASE } from "@/lib/utils";

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE, staggerChildren: 0.08 },
  },
};

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

type Props = {
  children: React.ReactNode;
  className?: string;
  id?: string;
  as?: "section" | "div" | "footer";
};

export function FadeInSection({ children, className, id, as = "section" }: Props) {
  const common = {
    id,
    className: cn("relative", className),
    variants: sectionVariants,
    initial: "hidden" as const,
    whileInView: "visible" as const,
    viewport: { once: true, amount: 0.25 },
  };

  if (as === "footer") {
    return <motion.footer {...common}>{children}</motion.footer>;
  }
  if (as === "div") {
    return <motion.div {...common}>{children}</motion.div>;
  }
  return <motion.section {...common}>{children}</motion.section>;
}
