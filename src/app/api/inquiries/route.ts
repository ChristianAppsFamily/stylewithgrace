import { NextResponse } from "next/server";
import { inquirySchema } from "@/lib/inquiry";
import { checkInquiryRate, getEmailConfig, sendInquiry } from "@/lib/inquiry-delivery";

export const runtime = "nodejs";
const maxBodyBytes = 12_000;
const deliveryError = "Your inquiry couldn’t be sent. Please try again or email Kouri directly.";

function error(message: string, status: number, headers?: HeadersInit) {
  return NextResponse.json({ message }, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

async function readJson(request: Request) {
  if (Number(request.headers.get("content-length")) > maxBodyBytes) return { oversized: true } as const;
  const reader = request.body?.getReader();
  if (!reader) return { value: null } as const;

  let size = 0;
  let decoded = "";
  const decoder = new TextDecoder();
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBodyBytes) {
        await reader.cancel();
        return { oversized: true } as const;
      }
      decoded += decoder.decode(value, { stream: true });
    }
    const value: unknown = JSON.parse(decoded + decoder.decode());
    return { value } as const;
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return error("This request was blocked.", 403);
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return error("Expected a JSON inquiry.", 415);
  }

  let body;
  try {
    body = await readJson(request);
  } catch {
    return error("The inquiry could not be read.", 400);
  }
  if ("oversized" in body) return error("The inquiry is too long.", 413);

  const result = inquirySchema.safeParse(body.value);
  if (!result.success) return error("Please check the inquiry fields and try again.", 400);
  if (result.data.website) return error("This inquiry could not be processed.", 400);

  const emailConfig = getEmailConfig();
  if (!emailConfig) return error("Online inquiries are temporarily unavailable. Please email Kouri directly.", 503);

  try {
    const rate = await checkInquiryRate(result.data.email, request.headers);
    if (!rate.allowed) {
      return error("Too many inquiries were sent recently. Please try again later or email Kouri directly.", 429,
        { "Retry-After": String(rate.retryAfter) });
    }

    const key = request.headers.get("idempotency-key");
    const validKey = key && /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(key) ? key : undefined;
    if (!await sendInquiry(result.data, emailConfig, validKey)) return error(deliveryError, 502);

    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return error(deliveryError, 502);
  }
}
