import { z } from "zod";

export const eventTypes = [
  "Milestone Birthday",
  "Children’s Celebration",
  "Baby Shower",
  "Graduation",
  "Prom",
  "Brunch or Social Gathering",
  "Other",
] as const;

export const inquiryServices = [
  "Event Planning", "Event Design", "Event Planning and Design", "Not sure yet",
] as const;

export const referralOptions = ["Instagram", "Google Search", "Referral", "Other"] as const;

function text(limit: number) {
  return z.string().max(limit, "Use " + limit + " characters or fewer.")
    .transform((value) => value.replace(/\p{Cc}/gu, (character) => character === "\n" || character === "\t" ? character : "").trim());
}

export const inquirySchema = z.object({
  fullName: text(100).pipe(z.string().min(1, "Enter your full name.")),
  email: text(254).pipe(z.email("Enter a valid email address.")),
  phone: text(40).optional(),
  eventType: z.enum(eventTypes, { error: "Choose an event type." }),
  timeframe: text(120).optional(),
  city: text(120).optional(),
  guestCount: text(60).optional(),
  budget: text(120).optional(),
  service: z.union([z.enum(inquiryServices), z.literal("")]).optional(),
  vision: text(2000).optional(),
  inspiration: text(500).refine((value) => {
    if (!value) return true;
    try {
      const url = new URL(value);
      return (url.protocol === "https:" || url.protocol === "http:") && !url.username && !url.password;
    } catch {
      return false;
    }
  }, "Enter a full link starting with https:// or http://.").optional(),
  referral: z.union([z.enum(referralOptions), z.literal("")]).optional(),
  website: z.string().max(120).optional(),
});

export type InquiryValues = z.input<typeof inquirySchema>;
export type Inquiry = z.output<typeof inquirySchema>;
