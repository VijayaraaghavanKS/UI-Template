import type { Vertical } from "./theme";

export type Doctor = {
  name: string;
  specialty: string;
  credentials: string;
  photo: string;
  photoSmile?: string;
};

export type Service = {
  slug: string;
  name: string;
  benefit: string;
  icon: string; // lucide icon name
};

export type Testimonial = {
  author: string;
  quote: string;
  rating: number;
  source: "Google" | "Yelp" | "Facebook";
  date: string;
};

export type Faq = { q: string; a: string };

export type PricingTier = {
  name: string;
  price: number;
  billing: "month" | "year" | "visit";
  features: string[];
  featured?: boolean;
};

export type BeforeAfter = {
  before: string;
  after: string;
  caption: string;
};

export type Hours = { day: string; open: string; close: string; closed?: boolean };

export type ClinicContent = {
  name: string;
  tagline: string;
  vertical: Vertical;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  hours: Hours[];
  mapEmbedSrc: string;
  rating: { score: number; count: number; years: number };
  doctors: Doctor[];
  services: Service[];
  stats: { yearsPractice: number; patients: number; procedures: number; rating: number };
  testimonials: Testimonial[];
  faqs: Faq[];
  beforeAfter: BeforeAfter[];
  insurances: string[];
  blog: { title: string; excerpt: string; minutes: number; image: string; slug: string }[];
  pricing: PricingTier[];
  languages: string[];
  facility: { title: string; description: string; image: string }[];
  social: { label: string; href: string }[];
};

export const clinic: ClinicContent = {
  name: "Brightsmile Dental",
  tagline: "Gentle, modern dentistry for every smile.",
  vertical: "dental",
  phone: "+1 (555) 123-4567",
  whatsapp: "+15551234567",
  email: "hello@brightsmile.example",
  address: "221 Linden Avenue, Suite 4B, Portland, OR 97204",
  hours: [
    { day: "Mon", open: "08:00", close: "18:00" },
    { day: "Tue", open: "08:00", close: "18:00" },
    { day: "Wed", open: "08:00", close: "18:00" },
    { day: "Thu", open: "08:00", close: "20:00" },
    { day: "Fri", open: "08:00", close: "17:00" },
    { day: "Sat", open: "09:00", close: "14:00" },
    { day: "Sun", open: "", close: "", closed: true },
  ],
  mapEmbedSrc:
    "https://www.openstreetmap.org/export/embed.html?bbox=-122.685%2C45.515%2C-122.665%2C45.530&layer=mapnik",
  rating: { score: 4.9, count: 612, years: 18 },
  doctors: [
    {
      name: "Dr. Maya Okafor",
      specialty: "Cosmetic & Restorative",
      credentials: "DDS, FAGD",
      photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80",
      photoSmile:
        "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&q=80",
    },
    {
      name: "Dr. Lucas Mehta",
      specialty: "Orthodontics",
      credentials: "DMD, MS Ortho",
      photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80",
      photoSmile:
        "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&q=80",
    },
    {
      name: "Dr. Priya Anand",
      specialty: "Pediatric Dentistry",
      credentials: "DDS, Diplomate ABPD",
      photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&q=80",
      photoSmile:
        "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=600&q=80",
    },
  ],
  services: [
    { slug: "cleaning", name: "Cleaning & Hygiene", benefit: "Fresh breath, healthier gums in 45 minutes.", icon: "Sparkles" },
    { slug: "whitening", name: "Teeth Whitening", benefit: "Up to 8 shades brighter, same visit.", icon: "Sun" },
    { slug: "implants", name: "Dental Implants", benefit: "Permanent, natural-feeling tooth replacement.", icon: "Anchor" },
    { slug: "orthodontics", name: "Invisalign & Braces", benefit: "Straight smile, on your schedule.", icon: "AlignCenter" },
    { slug: "pediatric", name: "Pediatric Care", benefit: "Kid-friendly visits that build lifelong habits.", icon: "Smile" },
    { slug: "emergency", name: "Emergency Dentistry", benefit: "Same-day relief, 7 days a week.", icon: "Siren" },
    { slug: "cosmetic", name: "Veneers", benefit: "Custom porcelain for a confident smile.", icon: "Gem" },
    { slug: "root-canal", name: "Root Canal", benefit: "Gentle, virtually painless tooth saving.", icon: "ShieldCheck" },
  ],
  stats: { yearsPractice: 18, patients: 5200, procedures: 24000, rating: 4.9 },
  testimonials: [
    { author: "Sara L.", quote: "I used to dread the dentist. Brightsmile changed that — the team is calm, kind, and unbelievably gentle.", rating: 5, source: "Google", date: "2 weeks ago" },
    { author: "Marcus T.", quote: "Booked online Friday, got an implant consult Monday. Transparent pricing and a real plan within an hour.", rating: 5, source: "Google", date: "1 month ago" },
    { author: "Aiko R.", quote: "My six-year-old now ASKS to go. That alone deserves five stars.", rating: 5, source: "Google", date: "3 weeks ago" },
    { author: "Jordan P.", quote: "Whitening results were beyond what I expected. Two visits and I stopped hiding my smile in photos.", rating: 5, source: "Yelp", date: "2 months ago" },
  ],
  faqs: [
    { q: "Do you accept my insurance?", a: "We accept Delta Dental, Cigna, Aetna, MetLife, Guardian, and most PPO plans. We'll verify your benefits before your visit — no surprises." },
    { q: "Will my treatment hurt?", a: "Modern dentistry is more comfortable than most people expect. We use topical numbing before any injection, offer sedation options, and pace each step to your comfort." },
    { q: "How long does a typical visit take?", a: "A new-patient exam runs about 60 minutes. Cleanings are 45 minutes. We confirm exact timing when we book your slot." },
    { q: "Are children welcome?", a: "Absolutely. Our pediatric team is trained for ages 1–17, with kid-sized rooms, tablets, and zero-pressure first visits." },
    { q: "Do you offer financing?", a: "Yes — we work with CareCredit and Sunbit, plus in-house monthly plans on treatments over $500. Most patients get approved in under 60 seconds." },
    { q: "What about dental emergencies?", a: "Call us anytime. We hold same-day slots for emergencies Monday–Saturday and have an on-call dentist for evenings and Sundays." },
    { q: "Is sedation available?", a: "We offer nitrous oxide, oral conscious sedation, and IV sedation for longer or more complex procedures. Your dentist will recommend the right option." },
    { q: "Are your protocols up to date?", a: "Our infection-control practices follow current CDC and OSHA guidance, including HEPA filtration in every operatory." },
  ],
  beforeAfter: [
    {
      before: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=900&q=80",
      after: "https://images.unsplash.com/photo-1581585504192-f237ed3a4b91?w=900&q=80",
      caption: "Porcelain veneers — 2 visits",
    },
    {
      before: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=900&q=80",
      after: "https://images.unsplash.com/photo-1559591937-abc3a5fb1c47?w=900&q=80",
      caption: "Invisalign — 11 months",
    },
  ],
  insurances: [
    "Delta Dental",
    "Cigna",
    "Aetna",
    "MetLife",
    "Guardian",
    "United Concordia",
    "Humana",
    "Blue Cross",
  ],
  blog: [
    {
      title: "What actually causes tooth sensitivity (and 3 quick fixes)",
      excerpt: "If cold water makes you wince, it's almost never random. Here's what's going on.",
      minutes: 4,
      image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80",
      slug: "tooth-sensitivity",
    },
    {
      title: "Invisalign vs. braces in 2026: which is right for you?",
      excerpt: "A short, honest comparison from someone who treats both every week.",
      minutes: 6,
      image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&q=80",
      slug: "invisalign-vs-braces",
    },
    {
      title: "Whitening that lasts: a dentist's quiet checklist",
      excerpt: "The shortcuts that wreck your enamel — and the routine that actually works.",
      minutes: 5,
      image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80",
      slug: "whitening-checklist",
    },
  ],
  pricing: [
    {
      name: "Basic Checkup",
      price: 99,
      billing: "visit",
      features: ["Comprehensive exam", "Digital X-rays", "Cleaning & polish", "Treatment plan"],
    },
    {
      name: "Family Plan",
      price: 39,
      billing: "month",
      features: [
        "2 cleanings / year per member",
        "All exams & X-rays included",
        "20% off other treatments",
        "No insurance needed",
        "Cancel anytime",
      ],
      featured: true,
    },
    {
      name: "Premium Smile",
      price: 1499,
      billing: "year",
      features: [
        "Everything in Family Plan",
        "Whitening twice a year",
        "Free emergency visits",
        "Priority scheduling",
        "Cosmetic consult included",
      ],
    },
  ],
  languages: ["English", "Spanish", "Mandarin", "Hindi"],
  facility: [
    {
      title: "3D digital scanning",
      description: "No more goopy impressions. We scan your bite in 60 seconds with iTero.",
      image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1200&q=80",
    },
    {
      title: "Same-day crowns",
      description: "Milled in-house with CEREC — walk in with a chipped tooth, walk out whole.",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200&q=80",
    },
    {
      title: "Comfort suites",
      description: "Heated blankets, noise-cancelling headphones, ceiling-mounted screens.",
      image: "https://images.unsplash.com/photo-1629909615184-74f495363b67?w=1200&q=80",
    },
    {
      title: "Pediatric corner",
      description: "Kid-sized chairs, a tooth-museum wall, and the bravery-medal tradition.",
      image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1200&q=80",
    },
  ],
  social: [
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "YouTube", href: "#" },
    { label: "TikTok", href: "#" },
  ],
};
