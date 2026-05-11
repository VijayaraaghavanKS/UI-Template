import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "bg-brand text-bg shadow-pill hover:bg-brand-2 hover:shadow-[0_10px_30px_-10px_rgba(14,77,69,0.45)]",
        ghost:
          "bg-transparent text-ink border border-line hover:border-ink/30 hover:bg-bg-alt/60",
        link: "text-ink underline-offset-4 hover:underline"
      },
      size: {
        pill: "rounded-full px-[22px] py-[14px] text-sm",
        sm: "rounded-full px-4 py-2 text-xs",
        lg: "rounded-full px-7 py-4 text-base"
      }
    },
    defaultVariants: { variant: "primary", size: "pill" }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size }), className)}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
