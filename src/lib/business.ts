export const business = {
  name: "Style With Grace Events",
  wordmark: "STYLE WITH GRACE",
  owner: "Kouri",
  base: "Palmdale, California",
  serviceArea: "Los Angeles & Antelope Valley",
  email: "Bookings@stylewithgraceevents.com",
  instagramHandle: "@stylewithgraceevents",
  instagramUrl: "https://www.instagram.com/stylewithgraceevents/",
  siteUrl: new URL(process.env.SITE_URL || "https://stylewithgraceevents.com").origin,
  description: "Style With Grace Events offers personalized event planning and design in Los Angeles and the Antelope Valley. Connect with Kouri to start planning your next celebration.",
} as const;

export const navigation = [
  { label: "Our Events", href: "/events" },
  { label: "Services", href: "/services" },
  { label: "Meet Kouri", href: "/about" },
  { label: "Inquire", href: "/inquire" },
] as const;

export const indexable = process.env.SITE_INDEXABLE === "true";
