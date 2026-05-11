// Hand-drawn axonometric "find us" illustration for the contact section.
// Replaces a generic grid map placeholder. Beats Google Maps embeds for
// brand feel until the real map is needed (see Contact section TODO).

import { ToothMark } from "@/components/tooth-mark";

export function IllustratedMap() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-line bg-bg-alt">
      {/* Soft layered backdrop */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 20% 100%, rgba(14,77,69,0.10), transparent 60%), radial-gradient(80% 60% at 100% 0%, rgba(232,184,110,0.18), transparent 60%)"
        }}
      />

      <svg
        viewBox="0 0 400 300"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        {/* Distant blocks, low contrast (axonometric, 30 degree axes) */}
        <g
          stroke="var(--ink)"
          strokeOpacity="0.18"
          fill="none"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Block back-left */}
          <path d="M40 110 L100 80 L160 110 L100 140 Z" />
          <path d="M40 110 L40 140 L100 170 L100 140" />
          <path d="M160 110 L160 140 L100 170" />

          {/* Block back-center */}
          <path d="M180 80 L240 50 L300 80 L240 110 Z" />
          <path d="M180 80 L180 100 L240 130 L240 110" />
          <path d="M300 80 L300 100 L240 130" />

          {/* Block back-right */}
          <path d="M260 130 L330 95 L390 125 L320 160 Z" />
          <path d="M260 130 L260 150 L320 180 L320 160" />
          <path d="M390 125 L390 145 L320 180" />
        </g>

        {/* Streets (drawn as soft ribbons) */}
        <g stroke="var(--ink)" strokeOpacity="0.08" strokeWidth="22" fill="none" strokeLinecap="round">
          <path d="M10 220 L380 60" />
          <path d="M-10 130 L400 280" />
        </g>
        {/* Street lane markings */}
        <g stroke="var(--bg)" strokeWidth="1.4" strokeDasharray="6 6" fill="none">
          <path d="M10 220 L380 60" />
          <path d="M-10 130 L400 280" />
        </g>

        {/* Clinic block, front-left (the highlighted one) */}
        <g>
          <path
            d="M120 190 L200 155 L280 190 L200 225 Z"
            fill="var(--brand)"
            fillOpacity="0.10"
            stroke="var(--brand)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Walls (slabs) */}
          <path
            d="M120 190 L120 220 L200 255 L200 225"
            fill="var(--brand)"
            fillOpacity="0.22"
            stroke="var(--brand)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M280 190 L280 220 L200 255 L200 225"
            fill="var(--brand)"
            fillOpacity="0.18"
            stroke="var(--brand)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Door + windows */}
          <rect x="186" y="220" width="14" height="18" fill="var(--bg)" stroke="var(--brand)" strokeWidth="1" />
          <rect x="148" y="206" width="10" height="8" fill="var(--bg)" stroke="var(--brand)" strokeWidth="1" />
          <rect x="232" y="206" width="10" height="8" fill="var(--bg)" stroke="var(--brand)" strokeWidth="1" />
        </g>

        {/* A few trees */}
        <g stroke="var(--ink)" strokeOpacity="0.3" strokeWidth="1.2" fill="var(--bg-alt)">
          <circle cx="90" cy="240" r="7" />
          <circle cx="312" cy="225" r="8" />
          <circle cx="345" cy="170" r="6" />
        </g>

        {/* Pin */}
        <g transform="translate(200,135)">
          <line x1="0" y1="0" x2="0" y2="20" stroke="var(--brand)" strokeWidth="1.4" strokeDasharray="2 3" />
          <circle r="12" fill="var(--brand)" />
          <circle r="14" fill="none" stroke="var(--brand)" strokeOpacity="0.3" strokeWidth="1.5">
            <animate attributeName="r" values="14;22;14" dur="3s" repeatCount="indefinite" />
            <animate attributeName="stroke-opacity" values="0.4;0;0.4" dur="3s" repeatCount="indefinite" />
          </circle>
        </g>
      </svg>

      {/* Floating coordinate label, top-right */}
      <div className="absolute right-4 top-4 rounded-full border border-line bg-bg/90 px-3 py-1 text-[10px] font-medium tracking-eyebrow text-ink-soft backdrop-blur">
        28.5984° N · 77.2278° E
      </div>

      {/* Address strip, bottom-left */}
      <div className="absolute bottom-4 left-4 max-w-[220px] rounded-md border border-line bg-bg/95 p-3 shadow-card backdrop-blur">
        <div className="flex items-center gap-2">
          <ToothMark className="h-4 w-4 text-brand" />
          <p className="font-serif text-sm text-ink">Lumen Dental</p>
        </div>
        <p className="mt-1 text-xs text-ink-soft">
          12B Khan Market, New Delhi
        </p>
        <p className="mt-0.5 font-serif text-[11px] italic text-ink-soft">
          A short walk from Lodhi Garden.
        </p>
      </div>
    </div>
  );
}
