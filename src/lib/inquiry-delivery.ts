import { createHash } from "node:crypto";
import { business } from "@/lib/business";
import type { Inquiry } from "@/lib/inquiry";

const interval = 15 * 60;
const counters = new Map<string, number>();
let localWindow = 0;

const redisRateLimit = [
  "for i, key in ipairs(KEYS) do",
  "  if tonumber(redis.call('GET', key) or '0') >= tonumber(ARGV[i + 1]) then return 0 end",
  "end",
  "for _, key in ipairs(KEYS) do",
  "  if redis.call('INCR', key) == 1 then redis.call('EXPIRE', key, ARGV[1]) end",
  "end",
  "return 1",
].join("\n");

function hash(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

function getTrustedClient(headers: Headers) {
  const header = process.env.VERCEL === "1" ? "x-vercel-forwarded-for" : process.env.INQUIRY_TRUSTED_IP_HEADER?.trim();
  if (!header || !/^[a-z0-9-]+$/i.test(header)) return undefined;
  return headers.get(header)?.split(",")[0]?.trim().slice(0, 128) || undefined;
}

export async function checkInquiryRate(email: string, headers: Headers) {
  const now = Math.floor(Date.now() / 1000);
  const window = Math.floor(now / interval);
  const retryAfter = interval - now % interval;
  const client = getTrustedClient(headers);
  const prefix = "swg:inquiry:" + window + ":";
  const limits = [
    { key: prefix + "total", max: 75 },
    { key: prefix + "email:" + hash(email.toLowerCase()), max: 5 },
  ];
  if (client) limits.push({ key: prefix + "client:" + hash(client), max: 8 });

  const redisUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (redisUrl && redisToken) {
    const response = await fetch(redisUrl, {
      method: "POST",
      headers: { Authorization: "Bearer " + redisToken, "Content-Type": "application/json" },
      body: JSON.stringify([
        "EVAL", redisRateLimit, limits.length, ...limits.map(({ key }) => key),
        retryAfter + 5, ...limits.map(({ max }) => max),
      ]),
      signal: AbortSignal.timeout(3500),
    });
    if (!response.ok) throw new Error("Rate limiter unavailable");
    const body: { result?: number } = await response.json();
    if (body.result !== 0 && body.result !== 1) throw new Error("Unexpected rate limiter response");
    return { allowed: body.result === 1, retryAfter };
  }

  if (localWindow !== window) {
    counters.clear();
    localWindow = window;
  }
  if (limits.some(({ key, max }) => (counters.get(key) ?? 0) >= max)) return { allowed: false, retryAfter };
  for (const { key } of limits) counters.set(key, (counters.get(key) ?? 0) + 1);
  return { allowed: true, retryAfter };
}

export function getEmailConfig() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  return apiKey && from ? { apiKey, from } : null;
}

export async function sendInquiry(inquiry: Inquiry, config: NonNullable<ReturnType<typeof getEmailConfig>>, idempotencyKey?: string) {
  const name = inquiry.fullName.replace(/\s+/gu, " ");
  const text = [
    "A new event inquiry for " + business.name + ".",
    "",
    "Full name: " + inquiry.fullName,
    "Email: " + inquiry.email,
    "Phone: " + (inquiry.phone || "Not provided"),
    "Event type: " + inquiry.eventType,
    "Date or timeframe: " + (inquiry.timeframe || "Not provided"),
    "City or venue: " + (inquiry.city || "Not provided"),
    "Estimated guests: " + (inquiry.guestCount || "Not provided"),
    "Estimated planning and design budget: " + (inquiry.budget || "Not provided"),
    "Services of interest: " + (inquiry.service || "Not provided"),
    "Inspiration link: " + (inquiry.inspiration || "Not provided"),
    "How they heard about us: " + (inquiry.referral || "Not provided"),
    "",
    "Event vision:",
    inquiry.vision || "Not provided",
  ].join("\n");

  const headers: HeadersInit = { Authorization: "Bearer " + config.apiKey, "Content-Type": "application/json" };
  if (idempotencyKey) headers["Idempotency-Key"] = "inquiry/" + idempotencyKey;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers,
    body: JSON.stringify({
      from: config.from,
      to: [business.email],
      reply_to: inquiry.email,
      subject: ["New Event Inquiry", inquiry.eventType, name].join(" — "),
      text,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) return false;
  const receipt: { id?: unknown } = await response.json();
  return typeof receipt.id === "string" && receipt.id.length > 0;
}
