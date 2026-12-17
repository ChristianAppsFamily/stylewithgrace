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
    alt: "Friends laughing together around a garden table filled with coral and pink flowers",
    focalPoint: "60% 48%",
  },
  milestone: {
    ...concept,
    src: "/images/events/milestone-dinner.webp",
    alt: "Black and champagne birthday dinner setting with candlelight and a sculptural balloon arrangement",
    focalPoint: "53% 49%",
  },
  milestoneDetail: {
    ...concept,
    src: "/images/events/milestone-place-setting.webp",
    alt: "Black dinnerware with champagne flatware, candlelight, and ivory flowers",
    focalPoint: "50% 55%",
  },
  brunch: {
    ...concept,
    src: "/images/events/colorful-brunch.webp",
    alt: "Sunny brunch tablescape with bright orange flowers, white linens, and turquoise glassware",
    focalPoint: "50% 48%",
  },
  brunchDetail: {
    ...concept,
    src: "/images/events/brunch-details.webp",
    alt: "Orange flowers, sliced citrus, and turquoise goblets against a white tablecloth",
    focalPoint: "54% 49%",
  },
  children: {
    ...concept,
    src: "/images/events/pastel-birthday.webp",
    alt: "Pastel birthday dessert table with colorful balloon accents and a playful backdrop",
    focalPoint: "51% 48%",
  },
  childrenDetail: {
    ...concept,
    src: "/images/events/pastel-desserts.webp",
    alt: "Small pastel cakes and cookies arranged on scalloped pastel dessert plates",
    focalPoint: "50% 52%",
  },
  social: {
    ...concept,
    src: "/images/brand/social.jpg",
    alt: "Style With Grace Events wordmark and a colorful garden celebration",
    focalPoint: "50% 50%",
  },
} as const satisfies Record<string, SiteImage>;
