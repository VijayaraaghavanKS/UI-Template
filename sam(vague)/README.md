# Vivo — Clinic SPA Template

A vertical-agnostic, conversion-focused single-page template for healthcare clinics — dental, dermatology, pediatrics, veterinary, physiotherapy, cosmetic, ENT, eye care, fertility, wellness.

Built with **Next.js 15 (App Router) · React 19 · Tailwind CSS v4 · Framer Motion · TypeScript**.

Scroll-linked animations (parallax in About, dashed path in Journey, progress rail) use Framer Motion's `useScroll` / `useTransform` — same scrub-style scroll-tied animation that GSAP ScrollTrigger provides, without the extra bundle.

## Quickstart

```bash
npm install
npm run dev   # → http://localhost:3000
```

Build:

```bash
npm run build
npm start
```

## Swap the vertical

The vertical drives both copy and brand colors. Two edits:

1. **Copy / data** — edit `lib/content.ts`. The `clinic` object is the single source of truth: name, doctors, services, hours, FAQs, pricing, testimonials, gallery.
2. **Theme color** — change `clinic.vertical` to one of:
   `'dental' | 'derma' | 'peds' | 'vet' | 'physio' | 'cosmetic' | 'eye' | 'ent' | 'fertility' | 'wellness'`.
   This sets `data-vertical` on `<html>` and `app/globals.css` swaps the brand color variables. Override per-clinic by adding your own `--brand-primary` / `--brand-secondary` rule.

## Inject your own clinic data

Replace the exported `clinic` constant in `lib/content.ts`. Every section pulls from this object — no other file needs to change.

Image URLs in `lib/content.ts` point at Unsplash for demo purposes. For production, host your own and update `next.config.ts` `images.remotePatterns` accordingly.

## Disable animations

Two ways:

- **Per-user**: animations already honor `prefers-reduced-motion`. Users who set the OS preference see fade-only / no-motion fallbacks automatically.
- **Globally**: in `app/globals.css`, the bottom `@media (prefers-reduced-motion: reduce)` block is the kill switch — remove the media query to force-disable for everyone.

## Project structure

```
app/
  layout.tsx        # Fonts, metadata, MedicalBusiness JSON-LD, skip link
  page.tsx          # Composes all 17 sections; below-the-fold sections lazy-loaded
  globals.css       # Tailwind v4 import + theme tokens + keyframes
components/
  sections/         # One file per section (17 total)
  ui/               # Container, Button, LinkButton
  Reveal.tsx        # Scroll-triggered fade-up wrapper
  ScrollProgress.tsx
  BackToTop.tsx
  MobileBookFab.tsx
lib/
  content.ts        # All clinic data
  theme.ts          # Vertical types & labels
  seo.ts            # MedicalBusiness JSON-LD builder
  utils.ts          # cn, usePrefersReducedMotion
```

## Sections (scroll order)

Nav · Hero · TrustBar · Services · Stats · About · Doctors · BeforeAfter · Facility · Journey · Pricing · Testimonials · FAQ · Blog · Location · BookingCTA · Footer

## Accessibility

- Single `<h1>`, logical heading order, semantic landmarks
- Skip-to-content link
- `:focus-visible` ring on every interactive element
- Carousel has pause + prev/next controls and ARIA labels
- Forms use visible labels and programmatic error linkage
- All hover-only effects degrade to active/tap on touch
- Color contrast ≥ 4.5:1 body, 3:1 large text (tune `--ink-muted` if you change brand colors)
- All animations gated by `prefers-reduced-motion`

## Performance notes

- Below-the-fold sections are `next/dynamic` — initial JS ships only Nav + Hero + ScrollProgress.
- Hero image is `priority`; everything else lazy-loads.
- `framer-motion` and `lucide-react` are tree-shaken via `experimental.optimizePackageImports`.
- Fonts use `display: swap` and CSS variables to avoid layout shift.

## What's intentionally minimal

- **No analytics / tag manager** — add yours in `app/layout.tsx`. HIPAA-conscious clinics should review what tags can attach to forms.
- **No backend** — `BookingCTA` form simulates submission with a 900ms delay. Wire to a Next.js Server Action, a Calendly embed, or your PMS.
- **No CMS** — `lib/content.ts` is plain TS. Swap for Sanity / Contentful / a CMS by re-exporting `clinic` from your fetcher.

## License

MIT — use, fork, ship.
