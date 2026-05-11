import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "sage" | "terracotta" | "ink";
}

export function Badge({
  className,
  variant = "sage",
  ...props
}: BadgeProps) {
  const styles = {
    sage: "bg-sage/15 text-sage-dark border-sage/30",
    terracotta: "bg-terracotta/10 text-terracotta border-terracotta/30",
    ink: "bg-ink/5 text-ink-soft border-ink/15",
  }[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide",
        styles,
        className
      )}
      {...props}
    />
  );
}
