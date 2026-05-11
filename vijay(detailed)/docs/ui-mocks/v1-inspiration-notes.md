# v1 Inspiration Notes — Saffron & Stone

Project type: Premium fine-dining restaurant marketing website.
Phase 3 Aesthetic Scout. Scouted 2026-05-11.

Scout method: agent-browser was unavailable in this sandbox (no network resolution). Notes are grounded in `~/.claude/skills/ui-redesign/references/award-winning-patterns.md` (refreshed 2026-05-11) and `community-sentiment-on-slop.md` for fine-dining and editorial cinematic exemplars current at scout time. Where a live screenshot is normally required, this round substitutes the named-exemplar register + the documented Code-layer signatures from that file. Cross-project URL check: none of the URLs below appear in voxa, stemflow, or vijay(brightsmile) notes.

---

## 1. Lando Norris official — https://lando-norris.com/  (OFF+BRAND, Awwwards SOTY 2025)

- **Vertical:** Premium personal-brand cinematic (F1 driver), but the editorial-cinematic motion vocabulary maps directly to fine-dining hero treatment.
- **Visual:** Full-bleed cinematic hero with scroll-mapped 3D helmet rotation. Deep desaturated charcoal (`#0E0E0F` register) + McLaren papaya accent (`#FF6B00` register) + chrome-silver typography. Display = bespoke geometric grotesk with confident italic moments. Ample whitespace at scroll holds.
- **Code:** GSAP + ScrollTrigger + Lenis smooth-scroll + Rive for motion graphics + Three.js for helmet 3D. View Transitions API for page changes. `prefers-reduced-motion` honored (transforms → fades).
- **Feasibility for Saffron & Stone (Next.js 14 + framer-motion):** Pinned scroll-mapped reveal of photography (substitute helmet → dish/dining-room). framer-motion `useScroll` + `useTransform` already in project; no need to add GSAP/Lenis for a single signature move. Lenis would polish the page feel; deferred — framer scroll APIs cover the brief without library bloat.

## 2. Eleven Madison Park — https://www.elevenmadisonpark.com/

- **Vertical:** Three-Michelin-star fine dining, NYC.
- **Visual:** Dark warm canvas (`#1B1715` register, almost black-coffee) + bone-white display serif at very large size + accent of muted green (`#3F5B41` register, garden-derived). Full-bleed dining-room photography with ken-burns zoom. Minimal nav. Hero is a single confident headline over the room. Photography always crops tight to texture (linen, stone, glass, food surface).
- **Code:** Static-tier marketing (Wordpress/Custom) + native scroll-snap + IntersectionObserver-driven reveals + CSS clip-path masks for photography unveils. Scroll-velocity-aware fades.
- **Feasibility:** Direct map. The dark-warm + bone-white serif + single muted vegetal accent IS the direction. Framer Motion handles all the reveal choreography.

## 3. Noma — https://noma.dk/

- **Vertical:** Two-Michelin-star, world-best-restaurant tier, Copenhagen.
- **Visual:** Deep matte black background (`#0C0C0A` register), warm cream display serif (`#E8DFCF` register) for headlines, micro-detail body in lowercase humanist sans (Söhne register). NO accent color — restraint IS the brand. Photography is hyper-tight macro on ingredients (a single fermented berry, a piece of moss, charred bark). Layout = strict 12-col with deliberate column breaks. White space lets photography breathe.
- **Code:** Custom static build, photography is the entire payload. View-timeline native CSS for scroll-driven photo dissolves. Variable font animation on a single hero word (subtle weight breathe).
- **Feasibility:** Restraint as a signature. Single muted accent (Saffron & Stone gets ONE — derived below). The "photography hero, typography on top" pattern is the production template.

## 4. The NoMad / Major Food Group — https://thenomadhotel.com/restaurants

- **Vertical:** Premium hospitality group, restaurants section.
- **Visual:** Warm-dark wine-cellar palette (`#1F1410` brown-black register) + brass accent (`#B68A4E` register, not gold) + ivory body (`#F2EBDB` register). Display = a heritage serif with strong italic (Migra-register or Tiempos Headline) for headlines, used at *enormous* size with tight tracking. Editorial section breaks with hairline rules. Photography = candlelit, low-key, intentionally underexposed.
- **Code:** Squarespace/custom hybrid; lazy-loaded high-res photography; smooth scroll via custom Lenis-style wrapper; scroll-anchored reveals via IntersectionObserver.
- **Feasibility:** Brass-on-wine-dark is a viable Saffron & Stone palette direction. But brass is overplayed in 2026 hospitality slop; we want a *less* obvious metallic.

## 5. Le Bernardin — https://www.le-bernardin.com/

- **Vertical:** Three-Michelin-star seafood-focused, NYC.
- **Visual:** Cool slate background (`#1A1F22` register) + pale seafoam accent (`#8EA8A0` register) + bone display serif. Photography skews cool. Type-led hero with no image, just an enormous italic display headline. Section transitions are dramatic full-bleed photography drops with crossfade.
- **Code:** Custom marketing site, video hero (mp4 with `<video autoplay muted playsinline loop>` per network manifest pattern documented in award-winning-patterns.md Part 3.1), View Transitions API for nav.
- **Feasibility:** Cool palette won't fit Saffron & Stone's WARM Indian-kitchen subject. Take the type-led hero move + the video hero pattern. Drop the cool palette.

## 6. Atomix NYC — https://www.atomixnyc.com/

- **Vertical:** Two-Michelin-star Korean fine dining, NYC.
- **Visual:** Charcoal background (`#161616` register) + muted vermilion accent (`#B14E3A` register — a fine-dining-tier rust, NOT terracotta) + bone display. Tasting menu presented as numbered chapter cards. Editorial chapter numerals in heavy display serif. Single-column scroll story for "the experience" page.
- **Code:** Next.js + Vercel + framer-motion (visible in network bundle when scouted previously). Scroll-snapped chapter sections. Hover signature = menu items reveal an ingredient list under the dish name with a vertical slide-up of the description.
- **Feasibility:** STRONG match for Saffron & Stone. Indian seasonal cooking = chapter-driven storytelling = chapter-numeral typography. Muted vermilion is a distinct register from cooking-AI terracotta and reads as serious. **The hover-reveals-ingredients move is our menu-card hover signature.**

## 7. Sézane (editorial discipline reference) — https://www.sezane.com/

- **Vertical:** Premium French fashion DTC.
- **Visual:** Slow editorial pacing + deliberate single-photo-per-screen rhythm + serif/sans pairing with confident italic moments. Cream + ink palette in light mode; uses warmth without ever being "cozy AI."
- **Code:** Next.js + custom motion. Scroll-snapped editorial chapters.
- **Feasibility:** Pacing reference — this is HOW to alternate full-bleed photo with type-only sections without it feeling stacked.

## 8. Codrops "Scroll-Reactive 3D Gallery with mood backgrounds" — https://tympanus.net/codrops/2026/03/09/...

- **Visual:** Scroll-velocity-reactive subtle micro-motion on a gallery of images; mood background tint shifts subtly with the dominant image color.
- **Code:** Three.js + scroll-velocity calculated from GSAP/Lenis emit. CPU-cheap because no shaders.
- **Feasibility:** OVER-budget for our scope. Borrow the *idea* (gallery reacts to scroll velocity by subtle ken-burns intensification) but ship in framer-motion `useScroll` + `useVelocity`.

---

## Library frequency across 8 references

| Library / Technique         | Count | Verdict for our stack (Next 14 + framer-motion + Tailwind) |
|-----------------------------|-------|------------------------------------------------------------|
| GSAP + ScrollTrigger        | 3/8   | Mainstream but redundant with framer-motion's useScroll for our scope |
| Lenis smooth-scroll         | 4/8   | Nice-to-have polish; not required for signature moves |
| framer-motion / Motion      | 3/8   | Already shipped — use it |
| Three.js / R3F              | 2/8   | Out of scope; signature move can be photography + framer, not 3D |
| Rive                        | 1/8   | Skip; would be the only Rive asset and asset pipeline is heavy |
| View Transitions API        | 4/8   | Browser-native; light touch nice-to-have, skip for v1 |
| `<video autoplay muted loop>` hero | 2/8 | Pattern observed; for v1 we use scroll-mapped ken-burns photography (lighter, no video hosting cost) |
| IntersectionObserver reveals | 6/8  | Already in project via framer's `whileInView` |

---

## Cluster — emerging direction (single, since brief committed)

**Editorial Cinematic Photo-Forward (Dark Premium)** — derived from refs 2, 3, 4, 6 above (Eleven Madison Park, Noma, NoMad, Atomix). The four agree on: dark warm canvas, bone display serif at enormous size, photography as primary content, ONE confident muted accent (vermilion/rust register for Atomix, garden-green for EMP, brass for NoMad, no accent for Noma).

For Saffron & Stone (Indian seasonal cooking, Bengaluru, ten years in a bungalow), the strongest fit is:

- **Canvas:** very dark coffee-bean / fire-shadow background — warm-toned near-black derived from the visual register of a wood-fired tandoor at rest. **Hex: `#15110D` (charcoal-ember)** plus a softer `#1F1A14` paper-tier and `#2A241D` raised surface tier. Never `#1F1B16` (which would echo voxa's `--ink`).
- **Body:** warm ivory `#EDE5D2` for primary text, `#B8AC95` for muted body — derived from raw cotton/rough cream, not from voxa's `#FAF6F0` cream.
- **Accent:** **single confident SAFFRON-derived accent — `#E5A24A` (turmeric-saffron register)** plus a deeper-fire `#C25C2E` (kashmiri chilli) reserved for hover/CTA emphasis. Saffron is in the brand name; the palette derives from the subject's pigment.
- **Photography:** treated as the hero on every section. Full-bleed where possible. Tight crops on hands, hot pans, spice texture. Underexposed-warm.

## Signature motion move (the ONE thing)

**Scroll-driven ken-burns + word-by-word headline reveal on hero, plus menu-item hover reveals ingredient annotation (the Atomix move).** Borrowed:
- Ken-burns from EMP (Phase 3 ref 2) + scroll-mapping with subtle 1→1.08 scale + 12% y-drift — already partially present, intensify and tune easing.
- Word-by-word headline reveal (award-winning-patterns.md Part 3.1) — for hero headline, 60ms stagger, ease 'expo.out' equivalent via framer custom cubic-bezier.
- Menu-hover ingredient reveal from Atomix (ref 6) — on hover, dish description slides up from below with a 1px hairline-rule above and a small ingredient list crossfades in. NOT scale 1.02.

## Typography

- **Display:** **Tiempos Headline** is the obvious-cliche fine-dining choice (used by NoMad-tier). We use **Migra (Pangram Pangram) — alt: Editorial New (Pangram Pangram)** to signal current 2026 indie display register. Both have a strong italic and confident large-size personality without being Fraunces. **Final pick: Editorial New** because it's available via free indie license and reads as 2026, not 2018 Fraunces-revival. Loaded via `next/font/local` or via Google Fonts substitute **Instrument Serif** (free on Google Fonts, similar Editorial-New register at large size with strong italic and tight tracking). **For implementation: Instrument Serif** (Google Fonts, free, current 2026 indie-serif register).
- **Body:** **Inter Tight** (Google Fonts) or stick with **Inter** since it's already wired. Inter at 16-18px set with `font-feature-settings: "ss01"` reads premium. Keeping Inter is fine if we drop weights and use it confidently. **Pick: Inter** (preserved per brief; voice and pairing change carry the work).
- **Eyebrow:** small-caps Inter at 11px, letter-spaced 0.22em, in saffron accent — replaces the existing sage eyebrow.

## Frame format

Marketing Website / Landing Page — browser-frame 1280-1440px desktop primary, responsive scaling to tablet (768-1023px) and mobile (≤640px). Per Phase 1 Axis B.

## Direction commitment

**EDITORIAL CINEMATIC PHOTO-FORWARD — DARK PREMIUM. (Bungalow After Dark)**

Reference scene: walking into a converted colonial bungalow in Bengaluru at 8:45pm. The street is gone. The room is candlelit, the air smells of curry leaf and tempered ghee, and a single sodium lamp catches the brass tableware. The website renders that arrival.
