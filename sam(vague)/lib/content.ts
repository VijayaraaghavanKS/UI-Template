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
  name: "Vivo Dental",
  tagline: "Same-week appointments. Insurance verified at the desk. Sedation available.",
  vertical: "dental",
  phone: "+1 (555) 123-4567",
  whatsapp: "+15551234567",
  email: "hello@vivo.example",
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
      specialty: "Cosmetic and restorative",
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
      specialty: "Pediatric dentistry",
      credentials: "DDS, Diplomate ABPD",
      photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&q=80",
      photoSmile:
        "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=600&q=80",
    },
  ],
  services: [
    { slug: "cleaning", name: "Cleaning and hygiene", benefit: "45-minute visit. Same-day x-rays included.", icon: "Sparkles" },
    { slug: "whitening", name: "In-chair whitening", benefit: "Up to 8 shades in a single 90-minute session.", icon: "Sun" },
    { slug: "implants", name: "Implants", benefit: "Single tooth to full arch. CT-planned, in-house surgery.", icon: "Anchor" },
    { slug: "orthodontics", name: "Invisalign and braces", benefit: "Free consult and 3D scan. Plans from 6 months.", icon: "AlignCenter" },
    { slug: "pediatric", name: "Pediatric care", benefit: "Ages 1 to 17. Sealants, sedation, and zero-pressure first visits.", icon: "Smile" },
    { slug: "emergency", name: "Emergency dentistry", benefit: "Same-day relief. On-call dentist 7 days a week.", icon: "Siren" },
    { slug: "cosmetic", name: "Veneers", benefit: "Custom porcelain. Two visits, lab-fabricated locally.", icon: "Gem" },
    { slug: "root-canal", name: "Root canal", benefit: "Single visit, microscope-assisted, with sedation if you want it.", icon: "ShieldCheck" },
  ],
  stats: { yearsPractice: 18, patients: 5200, procedures: 24000, rating: 4.9 },
  testimonials: [
    { author: "Sara L.", quote: "I used to put off the dentist for years. The team here took it slow, walked me through every step, and finished the work in three visits.", rating: 5, source: "Google", date: "2 weeks ago" },
    { author: "Marcus T.", quote: "Booked Friday, implant consult Monday, written treatment plan with itemized cost before I left the chair.", rating: 5, source: "Google", date: "1 month ago" },
    { author: "Aiko R.", quote: "My six-year-old asks to go now. The pediatric room has a real ceiling screen and the hygienist is unreal with kids.", rating: 5, source: "Google", date: "3 weeks ago" },
    { author: "Jordan P.", quote: "Whitening was two sessions, six shades. They flagged a cracked molar I had no idea about and saved me from a root canal.", rating: 5, source: "Yelp", date: "2 months ago" },
  ],
  faqs: [
    { q: "Which insurance plans do you accept?", a: "Delta Dental, Cigna, Aetna, MetLife, Guardian, United Concordia, Humana, and most PPO plans. We verify benefits before your first visit and itemize your portion in writing." },
    { q: "Will the work hurt?", a: "We numb topically before any injection and offer nitrous oxide, oral sedation, or IV sedation for longer procedures. You set the pace. We will not start the next step until you say you are ready." },
    { q: "How long is a first visit?", a: "60 minutes. Exam, full digital x-rays, periodontal charting, oral cancer screening, cleaning if there is time, and a written treatment plan with cost breakdown." },
    { q: "Do you see children?", a: "Yes. Ages 1 to 17. Dr. Anand is a board-certified pediatric dentist. We have a separate kid-sized treatment room and offer pediatric sedation when needed." },
    { q: "Do you offer financing?", a: "CareCredit and Sunbit at the desk, plus in-house monthly plans on treatments over $500. Most approvals take under 60 seconds and there is no penalty for paying early." },
    { q: "What if I have a dental emergency?", a: "Call any time. We hold same-day slots Monday through Saturday and have an on-call dentist for evenings and Sundays. Average call-back time is under 15 minutes." },
    { q: "Is sedation available for routine work?", a: "Nitrous for any visit on request. Oral conscious sedation for longer procedures. IV sedation in-office for surgery. Your dentist will recommend what fits the work and your medical history." },
    { q: "How are your infection-control protocols?", a: "We follow current CDC and OSHA guidance, run HEPA filtration in every operatory, and autoclave instruments between every patient. Logs are available on request." },
  ],
  beforeAfter: [
    {
      before: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=900&q=80",
      after: "https://images.unsplash.com/photo-1581585504192-f237ed3a4b91?w=900&q=80",
      caption: "Porcelain veneers, two visits",
    },
    {
      before: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=900&q=80",
      after: "https://images.unsplash.com/photo-1559591937-abc3a5fb1c47?w=900&q=80",
      caption: "Invisalign, eleven months",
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
      title: "What actually causes tooth sensitivity (and three things that fix it)",
      excerpt: "If cold water makes you wince, it is almost never random. Here is the short clinical answer.",
      minutes: 4,
      image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80",
      slug: "tooth-sensitivity",
    },
    {
      title: "Invisalign vs braces in 2026: a dentist who treats both walks through the trade-offs",
      excerpt: "Cost, timeline, hygiene, comfort, compliance. No marketing. Just the table you want to see.",
      minutes: 6,
      image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&q=80",
      slug: "invisalign-vs-braces",
    },
    {
      title: "Whitening that lasts: the routine that actually works after the chair",
      excerpt: "Whitening strips, charcoal toothpaste, oil pulling, lemon water. Which help, which wreck enamel.",
      minutes: 5,
      image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80",
      slug: "whitening-checklist",
    },
  ],
  pricing: [
    {
      name: "First visit",
      price: 99,
      billing: "visit",
      features: ["Comprehensive exam", "Full digital x-rays", "Cleaning and polish", "Written treatment plan"],
    },
    {
      name: "Family membership",
      price: 39,
      billing: "month",
      features: [
        "2 cleanings per year, per member",
        "All exams and x-rays included",
        "20 percent off other treatments",
        "No insurance required",
        "Cancel any time",
      ],
      featured: true,
    },
    {
      name: "Smile annual",
      price: 1499,
      billing: "year",
      features: [
        "Everything in Family membership",
        "In-chair whitening twice a year",
        "Emergency visits at no charge",
        "Priority scheduling on cancellations",
        "Annual cosmetic consult",
      ],
    },
  ],
  languages: ["English", "Spanish", "Mandarin", "Hindi"],
  facility: [
    {
      title: "iTero digital scanning",
      description: "No impression goop. We scan your bite in 60 seconds and overlay the result chairside.",
      image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1200&q=80",
    },
    {
      title: "Same-day crowns",
      description: "Milled in-house with CEREC. Walk in with a chipped molar at 9, leave at 11 with a permanent crown.",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200&q=80",
    },
    {
      title: "Comfort operatories",
      description: "Heated blankets, noise-cancelling headphones, ceiling-mounted screens. Nitrous available on request.",
      image: "https://images.unsplash.com/photo-1629909615184-74f495363b67?w=1200&q=80",
    },
    {
      title: "Pediatric room",
      description: "Kid-scaled chair, separate parent seating, a tooth-museum wall, and the bravery-medal tradition.",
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
