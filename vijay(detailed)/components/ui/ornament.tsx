import { cn } from "@/lib/utils";

/**
 * Chapter mark — a small editorial divider between sections.
 * A single saffron square offset against two hairline rules.
 * Replaces the prior asterism; not a fleuron, not a quill, not a diamond.
 */
export function ChapterMark({
  className,
  tone = "ivory",
}: {
  className?: string;
  tone?: "ivory" | "saffron";
}) {
  const color = tone === "saffron" ? "text-saffron" : "text-ivory/30";

  return (
    <div
      className={cn(
        "flex items-center justify-center gap-5 select-none",
        color,
        className
      )}
      aria-hidden
    >
      <span className="h-px w-14 sm:w-20 bg-current opacity-60" />
      <span className="block h-1.5 w-1.5 rotate-45 bg-saffron" />
      <span className="h-px w-14 sm:w-20 bg-current opacity-60" />
    </div>
  );
}

/**
 * S&S Monogram — typographic brand mark for ember canvas.
 * An italic ampersand inside a thin saffron square.
 */
export function Monogram({
  className,
  size = 48,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={cn("select-none", className)}
      fill="none"
      aria-hidden
    >
      <rect x="2" y="2" width="60" height="60" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <text
        x="50%"
        y="58%"
        textAnchor="middle"
        dominantBaseline="middle"
        style={{ fontFamily: "var(--font-instrument), Georgia, serif", fontStyle: "italic" }}
        fontSize="34"
        fill="currentColor"
      >
        &amp;
      </text>
    </svg>
  );
}

/**
 * Course numeral — small caps numeric chapter index.
 */
export function CourseNumeral({
  n,
  className,
}: {
  n: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "font-sans text-[0.7rem] tracking-[0.24em] uppercase text-saffron",
        className
      )}
    >
      {n}
    </span>
  );
}

// Backward-compat alias for the prior asterism import (if anything still uses it).
export const Asterism = ChapterMark;
