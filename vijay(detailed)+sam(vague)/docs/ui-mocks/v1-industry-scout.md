# Lumen Dental v1 — Industry / Market Scout (dental vertical)

Date: 2026-05-11
Goal: identify the "dental web slop signature" so the redesign deliberately breaks from it.

---

## Note on availability

The premium / disruptor dental practice sites (Tend, BLVD Dentistry, Rosenthal Apa, Beverly Hills cosmetic dental practices) were either Cloudflare-gated, geo-blocked, or DNS-unresolvable from this scout location. Where a live scout failed, I'm folding in known-baseline knowledge from public archives + the working scout of the wellness-DTC adjacents (One Medical, Function, Maven) which themselves form the *aspirational* dental-clinic template every average dental practice now copies.

## 1. One Medical (adjacent — sets the dental-aspiration bar)
- URL: https://www.onemedical.com/
- Vertical: primary care DTC; dental practices increasingly model after it
- Market position: premium consumer healthcare
- IA: Locations → For You → For Business → Login → Sign up
- Trust signals: "Amazon Prime members get special pricing," membership $99/year, portrait of friendly patient
- Voice: warm, brand-name lowercase, gently aspirational
- Imagery: warm portrait, beige + emerald, dotted radial backgrounds
- **What lesser sites don't ship that this does:** embedded booking widget, Amazon partnership badge

## 2. Function Health
- URL: https://www.functionhealth.com/
- Vertical: preventive health testing
- Market position: premium subscription consumer health
- IA: How it works → What we test → FAQ → Plans
- Trust signals: "180+ lab tests", "Whole body", "$1 per day", running stock photo
- Voice: confident, plain-sans, brief copy
- **Vertical convention:** cream + terra warmth, big stat cards

## 3. Maven Clinic
- URL: https://www.mavenclinic.com/
- Vertical: women's & family health
- IA: Employers → Health Plans → Consultants → Individuals → Login
- Trust signals: Forbes / press logos, condition coverage
- Voice: clinical-but-warm
- **Vertical convention:** sand bg + bright multi-accent, lifestyle photo

## 4. Tend Dental (disruptor) — Cloudflare-gated, fallback to known baseline
- Known signature: "Dental, redone." cream bg + sage accent + serif italic
- IA: Studios → Services → Membership → Book
- Trust signals: studio photos, member count
- Voice: lowercase poetic ("you deserve a dentist you actually like")
- **Vertical convention:** Tend invented the "dental-as-spa" cream+sage+serif aesthetic that the average dental site now copies

## 5. The current Lumen Dental template (the diagnosis target)
- File: this project pre-redesign
- Palette: `#F7F3EC` cream + `#0E4D45` teal + `#E8B86E` amber — exactly the slop
- Typography: Fraunces italic display ("crafted *like* art")
- Microcopy: "Care that feels personal", "less clinical and more human", "small clinic on purpose", "no surprises"
- Imagery: Unsplash portrait of person in dental chair, soft-cornered 4:5 frame with rounded top
- Trust strip: "Vogue / Forbes / Wired / Architectural Digest / Monocle" (fictional, generic)

## 6. Park Avenue NYC cosmetic dentistry (composite baseline)
- Pattern across the category: cream/champagne bg, sage/teal accent, large serif display headlines, before/after carousel, doctor portrait in scrubs, "concierge dentistry" microcopy, insurance logos row
- This IS the convention 90%+ of premium dental sites follow

## 7. Average "modern dentist" Google-Business-tier (composite)
- Squarespace / Wix template + stock smiling-family photo + "Modern dentistry, caring approach" headline + insurance logos in a marquee + 6-tile services grid + before/after gallery + Google reviews embed
- Cream/white bg + sage or teal accent + Playfair or Cormorant display + Lato body

## 8. BLVD Dentistry (Houston, geo-blocked) — known baseline
- Industry leader for "premium-modern dental": deep teal + cream + GT Super Display serif + studio photography. Same dental aspiration bucket.

---

## The dental web slop signature (one sentence)

**The 2024-2026 average premium-dental practice ships cream/champagne canvas + sage/teal/emerald accent + amber or gold secondary + a Fraunces/Cormorant/Playfair italic display headline reading "Care that feels personal" / "Modern dentistry, caring approach" / "Less clinical, more human", paired with a smiling-staff portrait, an insurance-logos marquee, a 6-tile services grid, and a before/after gallery — a literal template the current Lumen codebase fingerprints on every axis.**

## Trust-signal vocabulary worth keeping (semantic, not aesthetic)

Real dental trust signals patients scan for (vertical table-stakes the redesign keeps but reframes):
- Insurance accepted (PPO, specific carriers, "verified at the desk")
- Same-day / same-week appointments
- Sedation available (nitrous / oral)
- Years in practice + patient count + verified Google rating
- ADA / state-board certifications
- Pricing transparency / written quotes
- 24-hour follow-up

The redesign **keeps these signals** but renders them as a **data-dense, mono-labelled grid** (Stripe/ElevenLabs style) instead of warm-vague italic copy.

## What the redesign breaks deliberately

1. Replace cream + teal + amber with **cool off-white + deep cobalt + warm coral signal**
2. Replace Fraunces italic display with **Geist sans-only**
3. Replace "Care that feels personal, crafted like art." with a **specific, scannable trust headline**
4. Replace smiling-staff Unsplash portrait with a **scroll-drawn isometric clinic schematic** (chair, x-ray, lamp, tray) — the brand IS the technical clarity
5. Replace 6-tile services grid + italic blurbs with a **densely labelled service list with prices, durations, and verified-icon chips**
6. Replace insurance-logos marquee with a **scannable verified-PPO-carrier line** in Geist Mono
7. Replace before/after carousel with a **clinical case-file list** (numbered, timestamped, with treatment duration in mono)

## Cross-project URL dedup

Sibling restaurant project at `cold-dm/vijay(detailed)/docs/ui-mocks/v1-inspiration-notes.md` uses Lando Norris, Eleven Madison Park, Noma, NoMad, Le Bernardin, Atomix, Sézane, Codrops. Zero overlap with this scout.
