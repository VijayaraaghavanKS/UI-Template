# Saffron & Stone — Premium Restaurant Template

Mobile-first single-page marketing template for fine-dining and other small-business re-skins.

## Stack
Next.js 14 (App Router) · TypeScript · Tailwind · Framer Motion · lucide-react · next/font (Fraunces + Inter).

## Run
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Re-skinning
- Palette: `tailwind.config.ts` → `theme.extend.colors` (cream / ink / terracotta / sage).
- Fonts: `app/layout.tsx`.
- Section copy/images: each file in `components/sections/` owns its data at the top.
- Sections render in order in `app/page.tsx` — drop or re-arrange freely.

## File map
```
app/
  layout.tsx       # font setup + grain overlay
  page.tsx         # section assembly
  globals.css      # tokens, heading scales, utilities
components/
  ui/              # button, card, badge, FadeInSection
  sections/        # 10 section components (Nav … MobileBar)
lib/utils.ts       # cn(), EASE curve, fade variant
```

## Motion
All scroll-in animations use `cubic-bezier(0.16, 1, 0.3, 1)` via the `EASE` constant. Hero has a slow ken-burns. Cards lift on hover. No bouncing, spinning, or excessive parallax.
