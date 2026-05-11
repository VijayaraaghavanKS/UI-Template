"use client";

import { Phone, MessageCircle, Navigation } from "lucide-react";

export function MobileBar() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-cream/85 backdrop-blur-xl border-t border-ink/10 shadow-[0_-2px_12px_rgba(31,27,22,0.05)]">
      <div className="grid grid-cols-3 [&>a]:flex [&>a]:flex-col [&>a]:items-center [&>a]:justify-center [&>a]:gap-1 [&>a]:py-3 [&>a]:text-[11px] [&>a]:font-medium [&>a]:tracking-wide">
        <a href="tel:+918012345678" className="text-terracotta active:bg-terracotta/5">
          <Phone className="size-5" />
          <span>Call</span>
        </a>
        <a
          href="https://wa.me/918012345678"
          className="text-sage-dark border-x border-ink/10 active:bg-sage/5"
        >
          <MessageCircle className="size-5" />
          <span>WhatsApp</span>
        </a>
        <a
          href="https://maps.google.com/?q=Lavelle+Road+Bengaluru"
          target="_blank"
          rel="noreferrer"
          className="text-ink active:bg-ink/5"
        >
          <Navigation className="size-5" />
          <span>Directions</span>
        </a>
      </div>
      <div className="h-[env(safe-area-inset-bottom)] bg-cream/85" />
    </div>
  );
}
