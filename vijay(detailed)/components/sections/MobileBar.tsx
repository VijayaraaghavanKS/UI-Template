"use client";

import { Phone, MessageCircle, Navigation } from "lucide-react";

export function MobileBar() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-ember-deep/95 backdrop-blur-lg border-t border-ivory/[0.1]">
      <div className="grid grid-cols-3 [&>a]:flex [&>a]:flex-col [&>a]:items-center [&>a]:justify-center [&>a]:gap-1 [&>a]:py-3.5 [&>a]:text-[0.62rem] [&>a]:uppercase [&>a]:tracking-[0.2em] [&>a]:font-medium">
        <a href="tel:+918012345678" className="text-saffron active:bg-saffron/10">
          <Phone className="size-5" />
          <span>Call</span>
        </a>
        <a
          href="https://wa.me/918012345678"
          className="text-chilli border-x border-ivory/10 active:bg-chilli/10"
        >
          <MessageCircle className="size-5" />
          <span>WhatsApp</span>
        </a>
        <a
          href="https://maps.google.com/?q=Lavelle+Road+Bengaluru"
          target="_blank"
          rel="noreferrer"
          className="text-ivory active:bg-ivory/5"
        >
          <Navigation className="size-5" />
          <span>Map</span>
        </a>
      </div>
      <div className="h-[env(safe-area-inset-bottom)] bg-ember-deep/95" />
    </div>
  );
}
