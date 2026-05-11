// Section: Testimonials (two-row marquee)
// Adapt: any industry — the marquee pattern works for any social-proof
// section. Swap names, avatars, and quotes. Keep the pause-on-hover.

type T = { quote: string; name: string; sub: string; initials: string };

const items: T[] = [
  {
    quote:
      "I've been afraid of dentists since I was a kid. Anya somehow made me forget that within five minutes.",
    name: "Priya M.",
    sub: "Whitening, 2024",
    initials: "PM"
  },
  {
    quote:
      "They sent me the quote before the procedure. The final bill matched it down to the rupee. That's it. That's the review.",
    name: "Rohan K.",
    sub: "Implant, 2024",
    initials: "RK"
  },
  {
    quote:
      "My son actually asked when his next visit was. He's seven. I've stopped questioning it.",
    name: "Asha B.",
    sub: "Family, 2023",
    initials: "AB"
  },
  {
    quote:
      "I sat in the chair, looked up, and saw a tiny print on the ceiling. Small thing, but it tells you who runs this place.",
    name: "Vikram S.",
    sub: "Checkup, 2025",
    initials: "VS"
  },
  {
    quote:
      "She talked me out of veneers I'd already paid the deposit for. Said I didn't need them. Who does that?",
    name: "Neha P.",
    sub: "Consult, 2024",
    initials: "NP"
  },
  {
    quote:
      "Eleven months of Invisalign and I forgot I was wearing them most days. Result is exactly what I wanted.",
    name: "Karthik R.",
    sub: "Invisalign, 2024",
    initials: "KR"
  },
  {
    quote:
      "Same-day crown. I had a wedding the next morning. They made it work without making me feel rushed.",
    name: "Devika I.",
    sub: "Crown, 2023",
    initials: "DI"
  },
  {
    quote:
      "The follow-up call two weeks later is what sold me. Nobody does that.",
    name: "Arjun T.",
    sub: "Implant, 2025",
    initials: "AT"
  }
];

function Card({ t }: { t: T }) {
  return (
    <figure className="mx-4 flex w-[340px] shrink-0 flex-col rounded-md border border-line bg-bg p-6 shadow-card md:w-[420px] md:p-7">
      <div className="flex items-center gap-1 text-accent" aria-label="5 stars">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className="text-sm">
            ★
          </span>
        ))}
      </div>
      <blockquote className="mt-4 font-serif text-lg leading-snug text-ink text-pretty md:text-xl">
        {t.quote}
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/10 font-serif text-sm text-brand">
          {t.initials}
        </span>
        <span>
          <span className="block text-sm font-medium text-ink">{t.name}</span>
          <span className="block text-xs text-ink-soft">{t.sub}</span>
        </span>
      </figcaption>
    </figure>
  );
}

function Row({ direction }: { direction: "left" | "right" }) {
  const sequence = [...items, ...items];
  return (
    <div className="group relative overflow-hidden">
      <div
        className={`flex w-max ${
          direction === "left"
            ? "motion-safe:animate-marquee-left"
            : "motion-safe:animate-marquee-right"
        } group-hover:[animation-play-state:paused]`}
      >
        {sequence.map((t, i) => (
          <Card key={`${t.name}-${i}`} t={t} />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg to-transparent" />
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="section overflow-hidden bg-bg">
      <div className="container">
        <div className="max-w-xl">
          <p className="eyebrow">In their words</p>
          <h2 className="display-2 mt-4 font-serif">
            Two thousand patients,{" "}
            <span className="font-serif-italic text-brand">one philosophy</span>.
          </h2>
        </div>
      </div>

      <div className="mt-14 space-y-5">
        <Row direction="left" />
        <Row direction="right" />
      </div>
    </section>
  );
}
