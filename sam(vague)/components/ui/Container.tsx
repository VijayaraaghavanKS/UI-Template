import type { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
  as: As = "div",
}: PropsWithChildren<{ className?: string; as?: keyof React.JSX.IntrinsicElements }>) {
  const Tag = As as React.ElementType;
  return (
    <Tag className={cn("mx-auto w-full max-w-[80rem] px-6 md:px-8", className)}>
      {children}
    </Tag>
  );
}
