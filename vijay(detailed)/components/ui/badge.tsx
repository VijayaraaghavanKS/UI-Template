import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "saffron" | "chilli" | "ivory";
}

export function Badge({
  className,
  variant = "saffron",
  ...props
}: BadgeProps) {
  const styles = {
    saffron: "border-saffron/40 text-saffron",
    chilli: "border-chilli/50 text-chilli",
    ivory: "border-ivory/20 text-ivory-muted",
  }[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border px-3 py-[5px] text-[0.65rem] uppercase tracking-[0.22em] font-medium",
        styles,
        className
      )}
      {...props}
    />
  );
}
