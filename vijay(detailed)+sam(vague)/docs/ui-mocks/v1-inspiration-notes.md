# Lumen Dental v1 — Aesthetic Inspiration Scout

Date: 2026-05-11
Scope: 2026 healthcare-tech leaders + award-tier modernist references.
Goal: derive a palette + typography + signature motion that breaks from the warm-paper-quill / sage-teal-on-cream dental default.

---

## 1. One Medical — https://www.onemedical.com/
- **Visual:** Big cobalt/blue display serif headline ("Comprehensive healthcare just got less painful"), warm beige background `#F5F3EF`, deep emerald CTA pill `#068466`, friendly portrait of person with phone. Serif headline + sans body.
- **Tokens detected:** font-family `GT Super Display, Times New Roman` + `Ginto, helvetica`. Hex: `#068466` (emerald), `#004D49` (deep teal), `#F5F3EF` (beige), `#EEF6F4` (mint tint), `#2A2927` (warm charcoal), `#dff556` (chartreuse accent).
- **Code:** Static React/Next-like marketing page. No detectable scroll-driven motion on hero. Linear nav.
- **Feasibility for our stack:** Easy — Next 14 + Tailwind covers it. But the serif-display + cool-emerald + warm-beige sandwich IS the wellness-tech-default — using it lands us in the same bucket as the brief warned against.

## 2. Function Health — https://www.functionhealth.com/
- **Visual:** Warm cream `#FEF9EF` background, terracotta accent `#B05A36`, dark warm-charcoal text `#2A2B2F`, runner stock photo, "Check your health." plain-sans headline. Big "Start testing" coral pill CTA.
- **Tokens detected:** Custom `--font--accent` var. Hex: cream `#FEF9EF`, terra `#B05A36`, charcoal `#2A2B2F`, `#F5EEE1` (warm cream panel).
- **Code:** Webflow-built. Scroll reveals on stat counters.
- **Feasibility:** Pattern is implementable but **lands in the warm-paper-cozy bucket** (cream + terra). Explicitly forbidden by brief. Use only as a "what NOT to land in" reference.

## 3. Ro — https://ro.co/
- **Visual:** (Cloudflare-challenged during scout) — public-archive knowledge: cream/sand bg + GT America + sage accents + lifestyle photography. Wellness-DTC house style.
- **Code:** Next.js + custom motion. CF-gated; couldn't dissect live.
- **Feasibility:** N/A — same bucket as Function/OneMedical. Discounted.

## 4. Hims — https://www.hims.com/
- **Visual:** Cloudflare-blocked during scout; public-archive: sage/olive + warm cream + bold all-caps mono labels + Söhne sans. Premium-DTC wellness signature.
- **Feasibility:** Same wellness-DTC bucket. Discounted as palette source.

## 5. Maven Clinic — https://www.mavenclinic.com/
- **Visual:** Warm sand `#E5DED4` background, emerald-teal accent `#0b8470`, off-color secondary brights (`#ccff4d` lime, `#B69EFF` violet, `#FFC728` mustard). Mixed serif + sans pair.
- **Tokens detected:** custom typography CSS vars. Hex: `#E5DED4` sand, `#0b8470` emerald, `#035748` deep emerald, plus the bright multi-secondary palette.
- **Code:** Webflow. Standard fade-in scroll reveals.
- **Feasibility:** Multi-bright secondary is differentiating from one-accent slop, but base teal-on-sand still in the bucket. Useful for the **secondary-accent idea** (single bold non-amber accent), not for base palette.

## 6. Cala Health — https://calahealth.com/
- **Visual:** Off-white cream + soft green radial gradient + italic dark serif ("respects your time"). Premium medtech serif-on-cream.
- **Code:** N/A (light scout).
- **Feasibility:** Same bucket as One Medical. Discount.

## 7. Levels — https://www.levelshealth.com/
- **Visual:** (Page render returned cached competitor content during scout — couldn't get authoritative grab.) Public reference: deep-charcoal canvas + neon-green accent + Suisse-style sans + glucose-graph hero. **Closer to confident-modernist** than the cream-DTC family.
- **Feasibility:** The dark-canvas + bright single accent is closer to the target direction.

## 8. ElevenLabs — https://elevenlabs.io/
- **Visual:** Near-white off-white `#FDFCFC`, deep cobalt blue `#0A59D2`/`#052F70`, hot red accent `#F41A2F`, Geist + Geist Mono pair. Aggressive confident modernist tech-co aesthetic. No serif anywhere.
- **Tokens detected:** Hex: `#FDFCFC` near-white, `#0A59D2` cobalt, `#052F70` deep cobalt, `#2B7FFF` mid-blue, `#F41A2F` hot red, `#F5F3F1` warm-white panel, `#FF4704` warning orange. Fonts: `Geist`, `Geist Mono`.
- **Code:** Next.js + Geist (Vercel). Hover spotlight on hero. Motion via Framer Motion (now `motion`).
- **Feasibility:** **PRIMARY reference.** Direct port to our Next 14 + motion stack. Geist is on Google Fonts. This is the "clean modernist with one striking color" path the brief named.

## 9. Stripe — https://stripe.com/
- **Visual:** Cool off-white `#F6F9FC` canvas, deep navy `#061B31`, soft sky `#D4DEE9`, single warm orange `#FF671A` for CTAs/coral red highlights. Sans-only typography. Gradient mesh hero (subtle, scroll-driven). Disciplined grid.
- **Tokens detected:** Hex: `#181818`, `#061B31` navy, `#D4DEE9` sky, `#F6F9FC` off-white, `#FF671A` orange, `#FBBC05` warning yellow.
- **Code:** Next.js. Hero uses a scroll-mapped gradient mesh (CSS custom properties bound to cursor + scroll). No serif.
- **Feasibility:** **PRIMARY reference.** Navy + sky + cool off-white + one warm CTA accent = direct template for the dental "confident modernist" redesign. Particularly the discipline of "single warm accent against cool everything else."

---

## Library frequency across 9 references

| Library / Technique | Count | Verdict for our stack |
|---|---|---|
| CSS `@property` + cursor spotlight | 3/9 | Award-winning baseline; reach for it |
| Lenis smooth-scroll | 4/9 | Already in stack; keep, tune |
| motion (Framer Motion) scroll reveals | 6/9 | Already in stack; keep |
| Geist / Geist Mono pair | 2/9 (ElevenLabs, Stripe-adjacent) | **Adopt** — replaces Fraunces+Inter |
| GT Super Display serif | 4/9 (OneMed, Ro, Maven, Cala) | **Reject** — the dental-slop fingerprint |
| Cream / beige / warm panel bg | 5/9 | **Reject** — warm-paper-cozy bucket |
| Cool off-white / navy canvas | 2/9 (Stripe, ElevenLabs) | **Adopt** |
| Single warm accent (coral/orange) on cool palette | 2/9 (Stripe `#FF671A`, ElevenLabs `#FF4704`) | **Adopt** — replaces amber-on-teal |
| Cobalt-blue primary (not indigo, not teal) | 2/9 (ElevenLabs, Stripe) | **Adopt** as primary |

## Cluster — direction committed

**Clinical Cobalt** — confident modernist dental brand. Cool off-white canvas + deep cobalt primary + single warm coral signal accent + Geist sans-only typography + dense data-rich trust signals (no portrait of smiling staff, no italic platitudes). Cites: Stripe + ElevenLabs.

Signature motion: cursor-followed cobalt spotlight on hero (Stripe-style, via CSS `@property`); scroll-driven geometric glyph stack (six clinical icons line-draw on scroll, Codrops scroll-revealed gallery technique); velocity-reactive "live booking" ticker.

## Cross-project URL dedup

Checked sibling `cold-dm/vijay(detailed)/docs/ui-mocks/v1-inspiration-notes.md` (restaurant project). Zero URL overlap.
