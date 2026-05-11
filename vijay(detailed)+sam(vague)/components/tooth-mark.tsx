// Custom signature mark for Lumen Dental. A stylized tooth silhouette with a
// negative-space smile curve and a small dot for the light source (the
// "lumen"). Single-color, scalable, used in eyebrows, dividers, and footer.

import { cn } from "@/lib/utils";

export function ToothMark({
  className,
  outline = false
}: {
  className?: string;
  outline?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("inline-block", className)}
    >
      {/* Tooth body */}
      <path
        d="M7.5 3.5C9 2.6 10.4 2.5 12 2.5C13.6 2.5 15 2.6 16.5 3.5C18.3 4.6 18.8 6.6 18.4 8.5C18 10.4 17 12 16.6 14C16.2 16 16.5 18.5 15.4 20.4C14.6 21.7 13.4 22 12.7 20.5C12.2 19.5 12.1 18.3 11.6 17.3C11.2 16.6 10.5 16.7 10.2 17.4C9.7 18.4 9.7 19.7 9 20.7C8 22 6.9 21.5 6.4 20.2C5.6 18 6 15.7 5.5 13.5C5.1 11.7 4 10.2 3.7 8.3C3.3 6.4 3.9 4.5 5.7 3.7"
        strokeWidth={outline ? 1.3 : 1.5}
        fill={outline ? "none" : "currentColor"}
        fillOpacity={outline ? 0 : 0.08}
      />
      {/* Smile curve (negative-space arc inside) */}
      <path
        d="M8.5 7.5C9.5 8.5 10.7 9 12 9C13.3 9 14.5 8.5 15.5 7.5"
        strokeWidth={1.4}
        fill="none"
      />
      {/* The "lumen" dot */}
      <circle cx="12" cy="5.5" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  );
}
