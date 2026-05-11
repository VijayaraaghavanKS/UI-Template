// Subject-grounded SVG marks for the six services. Single-line, hand-drawn
// feel, all live on the same 40-unit canvas and stroke weight so they read
// as a set. These replace generic Lucide icons (Stethoscope/Sparkles/etc.)
// which were a slop tell — every medical site uses them.

type MarkProps = { className?: string };

const baseSvg = "h-7 w-7 stroke-current";
const stroke = { strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function CheckupMark({ className }: MarkProps) {
  // A mirror tool (the small round dentist mirror)
  return (
    <svg viewBox="0 0 40 40" fill="none" className={`${baseSvg} ${className ?? ""}`} aria-hidden>
      <circle cx="13" cy="13" r="7" {...stroke} />
      <circle cx="13" cy="13" r="3.2" {...stroke} fill="currentColor" fillOpacity="0.08" />
      <path d="M18 18 L29 30" {...stroke} />
      <path d="M29 30 L32 33" {...stroke} strokeWidth={2.2} />
      <circle cx="11.5" cy="11" r="0.8" fill="currentColor" />
    </svg>
  );
}

export function WhiteningMark({ className }: MarkProps) {
  // A tooth with three rising sparks (light)
  return (
    <svg viewBox="0 0 40 40" fill="none" className={`${baseSvg} ${className ?? ""}`} aria-hidden>
      <path
        d="M14 14C15 11 17 10 20 10C23 10 25 11 26 14C27 16 26 19 25.5 22C25 24 25 27 24 29C23.4 30 22 30 21.5 28.5C21 27 21 25 20 25C19 25 19 27 18.5 28.5C18 30 16.6 30 16 29C15 27 15 24 14.5 22C14 19 13 16 14 14Z"
        {...stroke}
      />
      <path d="M8 9 L10 10.5" {...stroke} />
      <path d="M6 14 L8 14" {...stroke} />
      <path d="M8 19 L10 18" {...stroke} />
    </svg>
  );
}

export function InvisalignMark({ className }: MarkProps) {
  // A tray / aligner curve over a tiny tooth row
  return (
    <svg viewBox="0 0 40 40" fill="none" className={`${baseSvg} ${className ?? ""}`} aria-hidden>
      <path d="M6 17 Q20 8 34 17" {...stroke} />
      <path d="M6 23 Q20 32 34 23" {...stroke} />
      <path d="M11 17 L11 23" {...stroke} />
      <path d="M16 17 L16 23" {...stroke} />
      <path d="M20 17 L20 23" {...stroke} />
      <path d="M24 17 L24 23" {...stroke} />
      <path d="M29 17 L29 23" {...stroke} />
    </svg>
  );
}

export function ImplantMark({ className }: MarkProps) {
  // A tooth with a screw/post indication beneath
  return (
    <svg viewBox="0 0 40 40" fill="none" className={`${baseSvg} ${className ?? ""}`} aria-hidden>
      <path
        d="M14 8C15 6 17 5 20 5C23 5 25 6 26 8C27 11 25 14 23 16 L23 21 C23 23 17 23 17 21 L17 16 C15 14 13 11 14 8Z"
        {...stroke}
      />
      <path d="M16 23 L24 23" {...stroke} />
      <path d="M17 26 L23 26" {...stroke} />
      <path d="M18 29 L22 29" {...stroke} />
      <path d="M19 32 L21 32" {...stroke} />
      <path d="M20 33 L20 36" {...stroke} />
    </svg>
  );
}

export function KidsMark({ className }: MarkProps) {
  // A tiny tooth with a smile
  return (
    <svg viewBox="0 0 40 40" fill="none" className={`${baseSvg} ${className ?? ""}`} aria-hidden>
      <path
        d="M12 14C13.5 11 16 10 20 10C24 10 26.5 11 28 14C29 17 28 21 27 24C26.3 26 26 30 24 31.5C23 32.2 22 30.5 21.5 28.5C21 26.5 20.7 25 20 25C19.3 25 19 26.5 18.5 28.5C18 30.5 17 32.2 16 31.5C14 30 13.7 26 13 24C12 21 11 17 12 14Z"
        {...stroke}
      />
      <circle cx="17" cy="17" r="0.8" fill="currentColor" />
      <circle cx="23" cy="17" r="0.8" fill="currentColor" />
      <path d="M17 21 Q20 23 23 21" {...stroke} />
    </svg>
  );
}

export function VeneersMark({ className }: MarkProps) {
  // A tooth in a frame (the porcelain shell visual)
  return (
    <svg viewBox="0 0 40 40" fill="none" className={`${baseSvg} ${className ?? ""}`} aria-hidden>
      <rect x="7" y="7" width="26" height="26" rx="3" {...stroke} />
      <path
        d="M15 14C16 12 18 11 20 11C22 11 24 12 25 14C25.6 15.5 25 17.5 24.5 19.5C24 21 24 23.5 23 25C22.4 26 21.5 25.7 21.2 24.5C20.9 23.3 20.6 22.5 20 22.5C19.4 22.5 19.1 23.3 18.8 24.5C18.5 25.7 17.6 26 17 25C16 23.5 16 21 15.5 19.5C15 17.5 14.4 15.5 15 14Z"
        {...stroke}
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path d="M10 30 L30 30" {...stroke} strokeOpacity="0.4" />
    </svg>
  );
}
