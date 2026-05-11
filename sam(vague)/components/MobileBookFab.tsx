"use client";

import { Calendar } from "lucide-react";

export function MobileBookFab() {
  return (
    <a
      href="#book"
      className="fixed bottom-4 left-4 right-4 z-40 grid place-items-center rounded-[2px] border border-[var(--ink)] bg-[var(--ink)] py-3.5 text-[var(--canvas)] hover:bg-[var(--signal)] hover:border-[var(--signal)] transition-colors md:hidden"
    >
      <span className="flex items-center gap-2 text-[0.92rem] font-medium">
        <Calendar size={16} strokeWidth={1.6} /> Book a visit
      </span>
    </a>
  );
}
