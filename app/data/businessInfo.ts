export const SITE_URL = "https://kodionsoftwares.com";

export const PRIMARY_PHONE = "+91-97816-73003";
export const PRIMARY_EMAIL = "info@kodionsoftwares.com";

export const KODION_PROFILES = [
  "https://www.linkedin.com/company/kodion-softwares",
  "https://www.facebook.com/kodionsoftwares/",
  "https://maps.app.goo.gl/d2MCJREc4qEp1Srp8",
  "https://inc42.com/company/kodion-softwares/",
  "https://www.goodfirms.co/company/kodion-softwares-pvt-ltd"

];

export const POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "A-614, Bestech Business Tower, Sector 66",
  addressLocality: "Mohali",
  addressRegion: "Punjab",
  postalCode: "160055",
  addressCountry: "IN",
} as const;

export const GEO_COORDINATES = {
  "@type": "GeoCoordinates",
  latitude: 30.6753,
  longitude: 76.7404,
} as const;

export const OPENING_HOURS = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: "Saturday",
    opens: "10:00",
    closes: "14:00",
  },
] as const;

// Schema definitions live in `app/lib/schema.ts` and are emitted once from the
// root layout. `aggregateRating` is now derived from visible testimonials
// (app/data/home.ts) so schema count always matches what users see on the page.
