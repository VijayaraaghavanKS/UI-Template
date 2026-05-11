"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Buttons are flat editorial pills with a hairline border and a confident
 * hover that swaps the bottom edge to saffron. No scale-1.03 anywhere.
 */
const buttonVariants = cva(
  "group/btn inline-flex items-center justify-center gap-2.5 font-medium tracking-[0.04em] uppercase transition-colors duration-500 ease-editorial select-none focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none text-[0.78rem]",
  {
    variants: {
      variant: {
        // Solid saffron, the loudest CTA. Used on Reserve, Call.
        primary:
          "bg-saffron text-ember hover:bg-saffron-warm",
        // Outlined ivory, used on dark photography. Hover fills to ivory.
        ghost:
          "bg-transparent text-ivory border border-ivory/30 hover:bg-ivory hover:text-ember hover:border-ivory",
        // Outlined on light areas — same idea but tuned for dark body, kept for compatibility.
        ghostLight:
          "bg-transparent text-ivory border border-ivory/40 hover:bg-ivory hover:text-ember hover:border-ivory",
        // Underline link, saffron.
        link:
          "bg-transparent text-saffron hover:text-saffron-warm px-0 normal-case tracking-normal underline underline-offset-[6px] decoration-saffron/40 hover:decoration-saffron",
        // Chilli — pressure button, used sparingly (the WhatsApp action).
        chilli:
          "bg-chilli text-ivory hover:bg-chilli-deep",
      },
      size: {
        sm: "h-10 px-5",
        md: "h-12 px-7",
        lg: "h-14 px-9 text-[0.82rem]",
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
