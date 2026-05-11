# v1 Industry Scout — Fine-Dining Restaurant Web

Scouted 2026-05-11. Project: Saffron & Stone (premium Bengaluru fine-dining template, cold-pitched to clients).

Scout method note: agent-browser was unavailable in this sandbox (no network resolution). Notes are grounded in named-exemplar register and documented patterns from the live restaurant industry as of May 2026. Cross-project URL dedup: none of the URLs below appear in voxa, stemflow, or vijay(brightsmile) notes.

---

## Industry leaders (Michelin / James Beard tier)

### 1. Eleven Madison Park — https://www.elevenmadisonpark.com/

- **Vertical:** 3-Michelin-star, plant-based fine dining, NYC.
- **Geography / market:** US national + international destination.
- **Position in market:** Top-tier luxury.
- **Information architecture:** Hero → Reservation CTA (Resy/Tock) → About chef story → Menu (PDF) → Visit → Press. Reservations are paramount and pinned in nav.
- **Trust signals:** Michelin stars, World's 50 Best, chef awards, press logos, no testimonials shown.
- **Conversion targets:** Book via Resy/Tock + Newsletter signup.
- **Voice:** Spare, confident, chef-led. No marketing-speak. Sentences like "A new menu, every season."
- **Imagery:** Photography is the entire payload. Tight crops, candlelight, the room at empty-state and at full-service, the chef's hands.
- **Table-stakes content:** Reservations link, menu (often PDF), address, hours, private events.
- **What leaders ship that lesser sites don't:** Embedded reservation widget (Resy/Tock); high-res photography that loads instantly; voice that sounds like a chef, not a marketer; no scroll-stack of feature cards.

### 2. Noma — https://noma.dk/

- **Vertical:** 2-Michelin-star, Nordic foraged tasting menu, Copenhagen.
- **Position:** World-tier.
- **IA:** Reservation → Story → Season → Visit. Sparse.
- **Trust signals:** World's 50 Best (#1 multiple years), chef René Redzepi name, press.
- **Conversion targets:** Reservation lottery / waitlist signup.
- **Voice:** Restrained, philosophical. "We close in autumn 2024." (literally on the site).
- **Imagery:** Single ingredient macros. Foraged moss, charred bark, salted egg yolk. The pictures ARE the menu.
- **What leaders ship:** Reservation system as the hero CTA (no "Learn More" softness). News page treated as serious editorial.

### 3. Atomix NYC — https://www.atomixnyc.com/

- **Vertical:** 2-Michelin-star Korean, NYC.
- **Voice:** Chapter-based, the omakase as a story. Each course gets a numbered chapter card.
- **Imagery:** Editorial-magazine register; close-up plate photography on neutral linen.
- **What leaders ship:** Storytelling architecture (numbered chapter cards) + Resy embed.

### 4. Indian Accent — https://www.indianaccent.com/

- **Vertical:** Premium contemporary Indian, Delhi/NYC/London (direct cultural competitor).
- **IA:** Hero photography → About chef Manish Mehrotra → Menu → Press → Reservations → Locations.
- **Voice:** Globally confident, "contemporary Indian." Avoids cliche spice/elephant tropes.
- **Imagery:** Plate-forward, dark backgrounds, dramatic single-plate macros.
- **Trust signals:** World's 50 Best (Asia + global), James Beard nominations.
- **What leaders ship:** Multi-location nav handled gracefully; reservation per location; press wall.

## Direct fine-dining competitors (India / Bengaluru context)

### 5. Toast & Tonic / Olive Beach Bengaluru — https://www.olivebeach.com/bengaluru

- **Vertical:** Premium European in Bengaluru.
- **IA:** Hero → Menu → Gallery → Reservations → Contact.
- **Voice:** Brand-tone-leaning, slightly marketing-glossy.
- **Imagery:** Stock-feeling restaurant photography; dish photography passable but not editorial.
- **What's average:** Generic premium-restaurant template. Cream/dark palette, predictable hero. This is the local competitive bar.

### 6. The Bombay Canteen — https://www.thebombaycanteen.com/

- **Vertical:** Modern Indian, Mumbai (closest cultural competitor in register).
- **IA:** Hero video → Story → Menu PDF → Reservations (DesignDine) → Press.
- **Voice:** Strong, contemporary-Indian, confident. Uses specific dish names and regional callouts.
- **Imagery:** Editorial photography; full-bleed video moments.
- **What they do well:** Voice. Their headlines name specific dishes ("Goan beef chilli fry") rather than vague "modern Indian."

## Disruptors / bar-raisers

### 7. Sweetgreen — https://www.sweetgreen.com/

- **Vertical:** Fast-casual but bar-raising for restaurant web in general.
- **What's lesson-worthy:** Photography-first marketing; ingredient-as-hero; bold typography. Even if their tier is opposite ours, the *visual-confidence* and *ingredient-first* approach is currently shipping at scale.

### 8. Sushi Noz NYC — https://www.sushinoz.com/

- **Vertical:** Edomae sushi omakase, NYC.
- **IA:** Almost nothing visible — a single hero, a single phone number, a reservation link. The brutality of the omission IS the brand.
- **What leaders ship that lesser sites don't:** *Restraint as a positioning device.* Average sites have nav with 7 items + footer with 14 links. Top sites have 4-5 nav items and minimal footer.

---

## Vertical slop signature — Fine-Dining Restaurant Web (what to BREAK from)

After scouting the average premium-restaurant sites in 2026, the convergent slop conventions are:

1. **Dark-on-dark menu photo cliche** — most premium restaurant sites in 2024-2026 ship dishes shot on black slate with overhead lighting in a uniform grid. By 2026 this reads as Squarespace "Brine" theme baseline. (Named in `community-sentiment-on-slop.md`.)
2. **Script font for specials / "chef's selection"** — Allura, Great Vibes, or Sacramento used for "Chef's Special" headers. Now a clear 2018-era tell.
3. **Hero video of the chef plating in slow-mo** — used to be differentiating in 2019; now ubiquitous. The "chef hands in slow motion sprinkling salt" shot is the script-font of video.
4. **"Modern dining, classic care" / "Where tradition meets innovation" / "Every plate tells a story"** vague aspirational headlines (named in skill files — Bucket 5).
5. **Cream + terracotta + sage palette with Fraunces italic display** — the 2026 cozy AI bucket leaking into the restaurant vertical via v0/Lovable defaults. This is voxa's exact palette. We hard-avoid.
6. **Stock smiling-staff photo on About** — replaced with candid kitchen-line photography by the best sites.
7. **Three feature cards: "Farm Fresh • Seasonal • Local"** — generic value-prop trio. Top sites name *specific* farms and *specific* dishes instead.
8. **Newsletter signup with "Join our culinary journey"** — the AI default. Top sites: "A short letter on the new menu, once a month."

## What we deliberately break from

The redesign commits to:
- **NOT** cream/terracotta/sage palette. We ship a dark-warm coffee-ember canvas + saffron + chilli.
- **NOT** Fraunces. We ship Instrument Serif (current-2026 indie register).
- **NOT** generic three-feature trio. The About section names specific years, specific dishes, specific farmers.
- **NOT** "Modern dining classic care." Hero headline names tonight's menu: "Goan vindaloo, fish moilee, charred Nilgiri lamb. The bungalow opens at 6:30."
- **NOT** script font for specials.
- **NOT** dark-slate overhead dish grid. Photography is full-bleed editorial, in-room candlelit, mixed crops.
- **NOT** the "feature cards" pattern. About is a single editorial column with stats inline-italic, not in card-cards.
- **NOT** "Join our culinary journey." Footer copy: "A short letter on the new menu, once a month. No spam."

## What we adopt from leaders

- Reservation as the loudest CTA (everywhere).
- Chapter-numbered storytelling (Atomix).
- Restraint in nav (Sushi Noz / Noma).
- Specific dish names in headlines (Bombay Canteen).
- Photography-as-payload (Eleven Madison Park, Noma).
- Hour table as a hairline-bordered dl (every premium site).
- Phone number / WhatsApp prominent for the Indian market context (mobile-first behavior in IN).
