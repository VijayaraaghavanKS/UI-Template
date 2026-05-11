import { forwardRef } from "react";
import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-[var(--ink)] text-[var(--canvas)] hover:bg-[var(--signal)] border border-[var(--ink)] hover:border-[var(--signal)]",
  secondary:
    "bg-[var(--paper-tile)] text-[var(--ink)] border border-[var(--line)] hover:border-[var(--ink)]",
  ghost:
    "bg-transparent text-[var(--ink)] border border-transparent hover:border-[var(--line)]",
};

const sizeClasses: Record<Size, string> = {
  md: "px-5 py-2.5 text-[0.9rem]",
  lg: "px-7 py-3.5 text-[0.95rem]",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-[2px] font-medium tracking-tight transition-colors duration-200 active:translate-y-[1px] focus-visible:outline-2";

type CommonProps = { variant?: Variant; size?: Size; className?: string };

export const Button = forwardRef<
  HTMLButtonElement,
  ButtonHTMLAttributes<HTMLButtonElement> & CommonProps
>(function Button(
  { variant = "primary", size = "md", className, children, ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      className={cn(base, variantClasses[variant], sizeClasses[size], className)}
      {...rest}
    >
      {children}
    </button>
  );
});

export function LinkButton({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & CommonProps) {
  return (
    <a
      className={cn(base, variantClasses[variant], sizeClasses[size], className)}
      {...rest}
    >
      {children}
    </a>
  );
}
