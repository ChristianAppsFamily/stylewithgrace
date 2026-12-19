export type SiteImage = {
  src: string;
  alt: string;
  source: string;
  status: "concept" | "portfolio";
  credit: string;
  focalPoint: string;
  permissions: string;
};

const concept = {
  source: "OpenAI ImageGen",
  status: "concept",
  credit: "AI-generated concept imagery",
  permissions: "Created for this site as an illustrative concept.",
} as const;

export const images = {
  hero: {
    ...concept,
    src: "/images/hero/garden-celebration.webp",
    alt: "Friends laughing together around a garden table filled with flowers",
    focalPoint: "60% 48%",
  },
  milestone: {
    ...concept,
    src: "/images/events/milestone-dinner.webp",
    alt: "Birthday dinner setting with candlelight and a sculptural balloon arrangement",
    focalPoint: "53% 49%",
  },
  milestoneDetail: {
    ...concept,
    src: "/images/events/milestone-place-setting.webp",
    alt: "Dark dinnerware with polished flatware, candlelight, and pale flowers",
    focalPoint: "50% 55%",
  },
  brunch: {
    ...concept,
    src: "/images/events/colorful-brunch.webp",
    alt: "Sunny brunch tablescape with flowers, white linens, and decorative glassware",
    focalPoint: "50% 48%",
  },
  brunchDetail: {
    ...concept,
    src: "/images/events/brunch-details.webp",
    alt: "Flowers, sliced citrus, and decorative goblets against a white tablecloth",
    focalPoint: "54% 49%",
  },
  children: {
    ...concept,
    src: "/images/events/pastel-birthday.webp",
    alt: "Birthday dessert table with balloon accents and a playful backdrop",
    focalPoint: "51% 48%",
  },
  childrenDetail: {
    ...concept,
    src: "/images/events/pastel-desserts.webp",
    alt: "Small cakes and cookies arranged on scalloped dessert plates",
    focalPoint: "50% 52%",
  },
  social: {
    ...concept,
    src: "/images/brand/social.jpg",
    alt: "Style With Grace Events wordmark beside a black-and-white garden celebration photograph",
    focalPoint: "50% 50%",
  },
} as const satisfies Record<string, SiteImage>;
