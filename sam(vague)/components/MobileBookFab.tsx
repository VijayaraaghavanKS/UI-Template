"use client";

import { Calendar } from "lucide-react";

export function MobileBookFab() {
  return (
    <a
      href="#book"
      className="fixed bottom-4 left-4 right-4 z-40 grid place-items-center rounded-full bg-[var(--brand-primary)] py-3.5 text-white shadow-[var(--shadow-lift)] md:hidden"
    >
      <span className="flex items-center gap-2 font-medium">
        <Calendar size={18} /> Book an appointment
      </span>
    </a>
  );
}
