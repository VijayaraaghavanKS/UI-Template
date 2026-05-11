"use client";

import { Container } from "@/components/ui/Container";
import type { ClinicContent } from "@/lib/content";

export function Footer({ clinic }: { clinic: ClinicContent }) {
  return (
    <footer className="relative bg-[var(--surface)] pt-20">
      <svg
        className="absolute -top-px left-0 w-full"
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          d="M0 30 Q300 0 600 30 T1200 30 V60 H0 Z"
          fill="var(--surface)"
        />
      </svg>

      <Container className="grid gap-10 pb-12 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="font-serif text-2xl">{clinic.name}</p>
          <p className="mt-3 max-w-sm text-sm text-[var(--ink-muted)]">{clinic.tagline}</p>
          <div className="mt-5 flex gap-3">
            {clinic.social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="grid h-9 w-9 place-items-center rounded-full bg-white text-[var(--ink)]/70 transition-transform hover:scale-110 hover:text-[var(--ink)] shadow-[var(--shadow-soft)]"
              >
                <span className="text-xs font-bold">{s.label[0]}</span>
              </a>
            ))}
          </div>
        </div>

        <FooterCol title="Visit">
          <li>{clinic.address}</li>
          <li>{clinic.phone}</li>
          <li>{clinic.email}</li>
        </FooterCol>

        <FooterCol title="Services">
          {clinic.services.slice(0, 5).map((s) => (
            <li key={s.slug}>
              <a href={`#service-${s.slug}`} className="hover:text-[var(--ink)]">
                {s.name}
              </a>
            </li>
          ))}
        </FooterCol>

        <FooterCol title="Practice">
          <li><a href="#about" className="hover:text-[var(--ink)]">About</a></li>
          <li><a href="#doctors" className="hover:text-[var(--ink)]">Doctors</a></li>
          <li><a href="#reviews" className="hover:text-[var(--ink)]">Reviews</a></li>
          <li><a href="#faq" className="hover:text-[var(--ink)]">FAQ</a></li>
          <li><a href="#book" className="hover:text-[var(--ink)]">Book</a></li>
        </FooterCol>
      </Container>

      <div className="border-t border-[var(--ink)]/8">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-[var(--ink-muted)] md:flex-row">
          <p>© {new Date().getFullYear()} {clinic.name}. All rights reserved.</p>
          <ul className="flex gap-5">
            <li><a href="#privacy" className="hover:text-[var(--ink)]">Privacy</a></li>
            <li><a href="#hipaa" className="hover:text-[var(--ink)]">HIPAA Notice</a></li>
            <li><a href="#accessibility" className="hover:text-[var(--ink)]">Accessibility</a></li>
            <li><a href="#sitemap" className="hover:text-[var(--ink)]">Sitemap</a></li>
          </ul>
        </Container>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-[var(--ink-muted)]">
        {title}
      </p>
      <ul className="space-y-2 text-sm text-[var(--ink-muted)]">{children}</ul>
    </div>
  );
}
