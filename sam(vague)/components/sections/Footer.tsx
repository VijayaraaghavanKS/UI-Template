"use client";

import { Container } from "@/components/ui/Container";
import type { ClinicContent } from "@/lib/content";

export function Footer({ clinic }: { clinic: ClinicContent }) {
  return (
    <footer className="bg-[var(--canvas)] pt-20 hairline-t">
      <Container className="grid gap-12 pb-12 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden>
              <rect x="0.5" y="0.5" width="27" height="27" rx="2" stroke="currentColor" />
              <path d="M7 7 L14 21 L21 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
            </svg>
            <p className="text-[1rem] font-medium tracking-tight">{clinic.name}</p>
          </div>
          <p className="mt-4 max-w-sm text-[0.92rem] leading-relaxed text-[var(--ink-2)]">
            {clinic.tagline}
          </p>
          <div className="mt-6 flex gap-2">
            {clinic.social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="grid h-9 w-9 place-items-center border border-[var(--line)] bg-[var(--paper-tile)] text-[var(--ink-2)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--canvas)] hover:border-[var(--ink)]"
              >
                <span className="mono text-[0.72rem] font-medium">{s.label[0]}</span>
              </a>
            ))}
          </div>
        </div>

        <FooterCol title="Visit">
          <li>{clinic.address}</li>
          <li className="mono text-[0.82rem]">{clinic.phone}</li>
          <li className="mono text-[0.82rem]">{clinic.email}</li>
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

      <div className="border-t border-[var(--line)]">
        <Container className="flex flex-col items-start justify-between gap-3 py-6 text-[0.78rem] text-[var(--ink-mute)] md:flex-row md:items-center">
          <p className="mono uppercase tracking-[0.12em]">
            © {new Date().getFullYear()} {clinic.name}. All rights reserved.
          </p>
          <ul className="mono flex gap-5 uppercase tracking-[0.12em]">
            <li><a href="#privacy" className="hover:text-[var(--ink)]">Privacy</a></li>
            <li><a href="#hipaa" className="hover:text-[var(--ink)]">HIPAA</a></li>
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
      <p className="eyebrow mb-4">{title}</p>
      <ul className="space-y-2.5 text-[0.9rem] text-[var(--ink-2)]">{children}</ul>
    </div>
  );
}
