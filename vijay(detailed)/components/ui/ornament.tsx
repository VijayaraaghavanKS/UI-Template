import { cn } from "@/lib/utils";

/**
 * Asterism — a small editorial divider used between sections.
 * Three diamond marks in a triangle with hairline rules either side.
 * Inspired by old printed menu books and chapter breaks.
 */
export function Asterism({
  className,
  tone = "ink",
}: {
  className?: string;
  tone?: "ink" | "terracotta" | "sage";
}) {
  const color =
    tone === "terracotta"
      ? "text-terracotta"
      : tone === "sage"
      ? "text-sage-dark"
      : "text-ink/40";

  return (
    <div
      className={cn(
        "flex items-center justify-center gap-4 select-none",
        color,
        className
      )}
      aria-hidden
    >
      <span className="h-px w-12 sm:w-16 bg-current opacity-50" />
      <svg
        viewBox="0 0 60 18"
        className="h-3 w-auto"
        fill="currentColor"
      >
        <path d="M30 0 L33 6 L30 12 L27 6 Z" />
        <path d="M10 6 L13 12 L10 18 L7 12 Z" />
        <path d="M50 6 L53 12 L50 18 L47 12 Z" />
      </svg>
      <span className="h-px w-12 sm:w-16 bg-current opacity-50" />
    </div>
  );
}

/**
 * S&S Monogram — typographic brand mark.
 * Two interlocking serifs forming an "S&S" sigil.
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
      stroke="currentColor"
      strokeWidth="1.25"
      aria-hidden
    >
      <circle cx="32" cy="32" r="30" opacity="0.4" />
      <circle cx="32" cy="32" r="27" opacity="0.2" strokeDasharray="2 3" />
      <text
        x="50%"
        y="54%"
        textAnchor="middle"
        dominantBaseline="middle"
        style={{ fontFamily: "var(--font-fraunces), Georgia, serif", fontStyle: "italic", fontWeight: 500 }}
        fontSize="22"
        fill="currentColor"
        stroke="none"
      >
        S
      </text>
      <text
        x="50%"
        y="54%"
        textAnchor="middle"
        dominantBaseline="middle"
        style={{ fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: 400 }}
        fontSize="10"
        fill="currentColor"
        stroke="none"
        dx="9"
        dy="-3"
      >
        &amp;
      </text>
    </svg>
  );
}

/**
 * Course numeral — small italic Roman numeral, used as a section bookmark.
 * E.g. used above each menu dish, on stat cards, on testimonial cards.
 */
export function CourseNumeral({
  n,
  className,
}: {
  n: string;
  className?: string;
}) {
  return (
    <span className={cn("course-numeral text-base md:text-lg", className)}>
      {n}.
    </span>
  );
}
