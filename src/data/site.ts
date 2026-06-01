export const SITE = {
  name: "OKC Roofing Services",
  url: "https://okcroofingservices.com",
  phone: "(405) 555-0199", // TODO: Replace with real phone number
  phoneHref: "tel:+14055550199",
  email: "info@okcroofingservices.com", // TODO: Replace with real email
  address: {
    street: "123 Main Street", // TODO: Replace with real address
    city: "Oklahoma City",
    state: "OK",
    zip: "73101", // TODO: Replace with real ZIP
    full: "123 Main Street, Oklahoma City, OK 73101",
  },
  hours: "Mon–Fri 7am–7pm, Sat 8am–5pm",
  licenseNumber: "TODO-LICENSE-NUMBER", // TODO: Insert real Oklahoma contractor license
  yearsInBusiness: 15, // TODO: Verify real number
  roofsCompleted: 2500, // TODO: Verify real number
  foundedYear: 2009, // TODO: Verify actual founding year
  // TODO: The following rating/review data MUST be from real, verifiable reviews only.
  // Do NOT display these values until you have genuine customer reviews.
  rating: 4.9, // TODO: Only display if real verified reviews exist
  reviewCount: 312, // TODO: Only display if real verified reviews exist
  social: {
    facebook: "#", // TODO: Add real Facebook page URL
    instagram: "#", // TODO: Add real Instagram URL
    google: "#", // TODO: Add real Google Business Profile URL
  },
} as const;

export type SiteConfig = typeof SITE;
