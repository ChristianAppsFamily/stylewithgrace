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
    introduction: "A poolside birthday dinner at golden hour, with coral flowers and gold place settings.",
    details: "Black napkins and gold place settings frame the coral flowers and cake. The balloons pick up the same colors, tying the table to the poolside setting.",
    photographs: [images.milestone, images.milestoneDetail],
  },
  {
    slug: "prom-celebrations",
    title: "Prom celebrations",
    occasion: "Prom",
    introduction: "A greenery wall and warm string lights set the scene for a formal portrait.",
    details: "The greenery brings out the emerald gown, while small gold accents and warm lights add definition around the guests.",
    photographs: [images.prom],
  },
  {
    slug: "little-moments-big-memories",
    title: "Little moments, big memories",
    occasion: "Children’s celebration",
    introduction: "A garden birthday with pastel balloons and a flower-topped cake.",
    details: "The balloons frame the gathering in peach, lavender, and yellow. A small cake table gives everyone a place to gather outdoors.",
    photographs: [images.children, images.childrenDetail],
  },
  {
    slug: "gatherings-with-personality",
    title: "Gatherings with personality",
    occasion: "Brunch or social gathering",
    introduction: "A garden brunch with flowers, patterned linens, and room for good conversation.",
    details: "A loose arrangement of pink and yellow flowers anchors the table. A floral tablecloth, fresh fruit, and pink drinks carry the color through the setting.",
    photographs: [images.brunch, images.brunchDetail],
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
