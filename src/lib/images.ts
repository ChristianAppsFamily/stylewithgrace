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

const supplied = {
  source: "Style With Grace Events",
  status: "concept",
  credit: "Photo supplied by Style With Grace Events",
  permissions: "Provided for use on the Style With Grace Events website.",
} as const;

export const images = {
  hero: {
    ...concept,
    src: "/images/hero/garden-celebration.webp",
    alt: "Friends laughing together around a garden table filled with flowers",
    focalPoint: "60% 48%",
  },
  milestone: {
    ...supplied,
    src: "/images/preview/poolside-milestone.webp",
    alt: "Guests laughing around a poolside birthday table with a cake and gold balloons",
    focalPoint: "50% 37%",
  },
  prom: {
    ...supplied,
    src: "/images/preview/formal-portrait.webp",
    alt: "Two guests in a tuxedo and emerald gown against a greenery wall with warm lights",
    focalPoint: "50% 38%",
  },
  milestoneDetail: {
    ...concept,
    src: "/images/events/milestone-place-setting.webp",
    alt: "Dark dinnerware with polished flatware, candlelight, and pale flowers",
    focalPoint: "50% 55%",
  },
  brunch: {
    ...supplied,
    src: "/images/preview/ladies-brunch.webp",
    alt: "Three friends laughing over brunch at a garden table with fresh flowers",
    focalPoint: "50% 45%",
  },
  brunchDetail: {
    ...concept,
    src: "/images/events/brunch-details.webp",
    alt: "Flowers, sliced citrus, and decorative goblets against a white tablecloth",
    focalPoint: "54% 49%",
  },
  children: {
    ...supplied,
    src: "/images/preview/garden-birthday.webp",
    alt: "A family gathered around a flower-topped birthday cake beside pastel balloons",
    focalPoint: "50% 48%",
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
