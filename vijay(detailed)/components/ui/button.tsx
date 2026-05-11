"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-btn font-medium tracking-wide transition-all duration-300 ease-editorial select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/50 focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "bg-terracotta text-cream hover:bg-terracotta-dark hover:scale-[1.03] shadow-sm",
        ghost:
          "bg-transparent text-ink border border-ink/20 hover:border-ink/60 hover:bg-ink/5 hover:scale-[1.03]",
        ghostLight:
          "bg-transparent text-cream border border-cream/40 hover:border-cream hover:bg-cream/10 hover:scale-[1.03]",
        link:
          "bg-transparent text-terracotta hover:text-terracotta-dark underline-offset-4 hover:underline px-0",
        sage:
          "bg-sage text-cream hover:bg-sage-dark hover:scale-[1.03]",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-14 px-8 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
