import { images, type SiteImage } from "@/lib/images";

export type Celebration = {
  slug: string;
  title: string;
  occasion: string;
  introduction: string;
  details: string;
  photographs: readonly [SiteImage, ...SiteImage[]];
  verifiedContribution?: string;
};

export const celebrations: readonly Celebration[] = [
  {
    slug: "milestone-birthdays",
    title: "Milestone birthdays",
    occasion: "Milestone birthday",
    introduction: "A candlelit dinner in black, ivory, and champagne for a birthday worth dressing up for.",
    details: "Matte black linens give candlelight and champagne accents room to shine. An asymmetric balloon arrangement frames the room, while ivory florals keep the table soft and inviting.",
    photographs: [images.milestone, images.milestoneDetail],
  },
  {
    slug: "gatherings-with-personality",
    title: "Gatherings with personality",
    occasion: "Brunch or social gathering",
    introduction: "A sunlit brunch concept with tangerine blooms, turquoise glassware, and room for good conversation.",
    details: "Orange and turquoise repeat in the flowers, glassware, and small details along the table. White linens let the colors stand out, and low arrangements keep the sightlines open between guests.",
    photographs: [images.brunch, images.brunchDetail],
  },
  {
    slug: "little-moments-big-memories",
    title: "Little moments, big memories",
    occasion: "Children’s celebration",
    introduction: "A pastel birthday concept built around a playful backdrop and a dessert table little guests can get excited about.",
    details: "Lavender, peach, and butter yellow carry through the backdrop and treats. Simple shapes and displays at different heights make the dessert table feel playful while giving the cake its own moment.",
    photographs: [images.children, images.childrenDetail],
  },
];

export const serviceOptions = [
  {
    id: "event-planning",
    title: "Event Planning",
    description: "Start with the occasion, the people you want there, and the details you already know. Kouri helps you organize those ideas into a clear direction for your celebration so you can decide what matters most and what to tackle next.",
    cta: "Let’s Plan Your Event",
    photograph: images.brunch,
  },
  {
    id: "event-design",
    title: "Event Design",
    description: "Give your celebration a style that feels like you. Kouri helps shape the color palette, atmosphere, and personal touches that carry through the space, so the details feel connected from the first impression to the last.",
    cta: "Let’s Design Your Event",
    photograph: images.milestoneDetail,
  },
] as const;

export const processSteps = [
  { title: "Share your celebration", copy: "Tell Kouri what you’re celebrating and what you know so far." },
  { title: "Explore the vision", copy: "Talk through the feeling, ideas, and details that matter to you." },
  { title: "Confirm the details", copy: "Review the direction and agree on the details for your event." },
  { title: "Celebrate your moment", copy: "Gather your people and enjoy the occasion you imagined." },
] as const;

export const serviceQuestions = [
  {
    question: "Where is Style With Grace Events based?",
    answer: "Kouri is based in Palmdale, California, and serves Los Angeles and the Antelope Valley.",
  },
  {
    question: "Can I inquire if my date, venue, or budget is still flexible?",
    answer: "Yes. Share what you know now and tell Kouri where you’d like guidance.",
  },
  {
    question: "Does sending an inquiry reserve my date?",
    answer: "Sending an inquiry starts the conversation. It does not reserve an event date.",
  },
] as const;
