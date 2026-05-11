import type { ClinicContent } from "./content";

export function buildMedicalBusinessJsonLd(c: ClinicContent) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: c.name,
    description: c.tagline,
    telephone: c.phone,
    email: c.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: c.address,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: c.rating.score,
      reviewCount: c.rating.count,
    },
    openingHoursSpecification: c.hours
      .filter((h) => !h.closed)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.day,
        opens: h.open,
        closes: h.close,
      })),
  };
}
