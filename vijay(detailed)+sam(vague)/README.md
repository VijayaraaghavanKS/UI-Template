# Lumen Dental — Premium Landing Template

A single-page premium landing site template for a modern dental clinic, designed to feel custom and crafted — not like a generic medical SaaS landing page.

## Stack

- **Next.js 14** App Router (RSC where possible)
- **Tailwind CSS** + shadcn/ui primitives
- **Framer Motion** (`motion/react`) for all animations
- **Lenis** for smooth scroll
- **lucide-react** icons
- **Fraunces** (serif) + **Inter** (sans), self-hosted via `next/font/google`

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project layout

```
app/
  layout.tsx        # Fonts, providers, page fade
  page.tsx          # Wires all 13 sections together
  globals.css       # CSS vars, dark mode, grain overlay, reduced-motion
components/
  sections/         # 13 standalone, reusable sections
  ui/               # Button, Accordion (shadcn-style)
  lenis-provider.tsx
  page-fade.tsx
  section-divider.tsx
  floating-cta.tsx
lib/
  motion.ts         # Shared easing, variants, viewport defaults
  utils.ts          # cn() class merger
tailwind.config.ts  # Design tokens + keyframes
```

## Design tokens

Defined in `app/globals.css` (CSS vars) and `tailwind.config.ts` (theme):

| Token         | Light       | Dark        | Usage                  |
| ------------- | ----------- | ----------- | ---------------------- |
| `--bg`        | `#F7F3EC`   | `#0F1B1A`   | Page background        |
| `--bg-alt`    | `#EFE8DC`   | `#0A1413`   | Section alt background |
| `--ink`       | `#0F1B1A`   | `#F7F3EC`   | Headlines, body        |
| `--ink-soft`  | `#2A3A38`   | `#D8D0C2`   | Secondary text         |
| `--brand`     | `#0E4D45`   | `#2BA395`   | Primary, deep teal     |
| `--brand-2`   | `#1F7A6E`   | `#4FBDB0`   | Brand hover            |
| `--accent`    | `#E8B86E`   | `#E8B86E`   | Used sparingly (~5%)   |

Dark mode: add the `dark` class to `<html>` (toggle not wired by default — drop in your preferred theme switcher).

## Adapting sections for other industries

Every section file in `components/sections/` opens with a comment describing how to repurpose it for a restaurant, boutique, or hotel. The bones are industry-agnostic; you change copy, icons, and imagery.

## Notes

- Photography uses Unsplash placeholder URLs. Swap them out at the `// TODO: swap` markers.
- The map embed in the Contact section is a stylized placeholder — drop in a real `<iframe>` from Google Maps.
- Form submission is mocked client-side. Wire to your backend in `components/sections/contact.tsx`.
- `prefers-reduced-motion` disables parallax, marquees, pinning, count-ups, and continuous loops globally via `globals.css`.
