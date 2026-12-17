import { test, expect, type Page } from "@playwright/test";

const testProvider = "http://127.0.0.1:3101";
const inquiry = { fullName: "Browser Test", email: "browser@example.test", eventType: "Milestone Birthday" };

async function fillRequired(page: Page, name: string, email: string) {
  await page.getByLabel("Full name").fill(name);
  await page.getByLabel("Email address").fill(email);
  await page.getByLabel("Event type").selectOption(inquiry.eventType);
}

test("disconnected preview offers a genuine contact alternative", async ({ page, request }) => {
  await page.goto("/inquire");
  await expect(page.getByRole("status")).toContainText("Online inquiries are temporarily unavailable.");
  await expect(page.getByRole("status").getByRole("link")).toHaveAttribute("href", "mailto:Bookings@stylewithgraceevents.com");
  await expect(page.getByRole("button", { name: "Send My Inquiry" })).toBeDisabled();
  const response = await request.post("/api/inquiries", { data: inquiry });
  expect(response.status()).toBe(503);
  expect(await response.json()).not.toHaveProperty("ok");
});

test("client validation, provider acceptance, and loading state", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(testProvider + "/inquire");
  await page.getByRole("button", { name: "Send My Inquiry" }).click();
  await expect(page.getByText("Enter your full name.")).toBeVisible();
  await expect(page.getByLabel("Full name")).toBeFocused();
  await fillRequired(page, "Accepted Test", "accepted@example.test");
  await page.getByLabel("Inspiration link").fill("javascript:bad");
  await page.getByRole("button", { name: "Send My Inquiry" }).click();
  await expect(page.getByText("Enter a full link starting with https:// or http://.")).toBeVisible();
  await page.getByLabel("Inspiration link").fill("https://example.test/inspiration");
  await page.getByLabel("Estimated budget for planning and design").fill("I’d like guidance");
  await page.getByRole("button", { name: "Send My Inquiry" }).click();
  await expect(page.getByRole("button", { name: "Sending Your Inquiry…" })).toBeDisabled();
  await expect(page.getByRole("heading", { name: "Thank you for your inquiry." })).toBeVisible();
  await expect(page.getByRole("status")).toBeFocused();
});

test("provider errors retain values and a retry uses the same idempotency key", async ({ page }) => {
  await page.goto(testProvider + "/inquire?service=event-planning");
  await fillRequired(page, "Retry Once", "retry@example.test");
  await page.getByLabel("Tell us about your vision").fill("Dinner outside in warm colors.");
  const submit = page.getByRole("button", { name: "Send My Inquiry" });
  await submit.click();
  await expect(page.locator("form").getByRole("alert")).toContainText("Your inquiry couldn’t be sent.");
  await expect(page.getByLabel("Full name")).toHaveValue("Retry Once");
  await expect(page.getByLabel("Email address")).toHaveValue("retry@example.test");
  await expect(page.getByLabel("Services of interest")).toHaveValue("Event Planning");
  await expect(page.getByLabel("Tell us about your vision")).toHaveValue("Dinner outside in warm colors.");
  await submit.click();
  await expect(page.getByRole("heading", { name: "Thank you for your inquiry." })).toBeVisible();
});

test("API rejects malformed, oversized, spam, and cross-site submissions", async ({ request }) => {
  const url = testProvider + "/api/inquiries";
  const cases: { data: Record<string, string> | string; headers?: Record<string, string>; status: number }[] = [
    { data: { ...inquiry, email: "bad" }, status: 400 },
    { data: '{"bad"', headers: { "content-type": "application/json" }, status: 400 },
    { data: { ...inquiry, vision: "x".repeat(12_000) }, status: 413 },
    { data: { ...inquiry, website: "spam.example" }, status: 400 },
    { data: "not json", status: 415 },
    { data: inquiry, headers: { "sec-fetch-site": "cross-site" }, status: 403 },
  ];
  for (const { data, headers, status } of cases) expect((await request.post(url, { data, headers })).status()).toBe(status);
});

test("API requires an acceptance receipt and rate limits repeat requests", async ({ request }) => {
  const url = testProvider + "/api/inquiries";
  const missing = await request.post(url, { data: { ...inquiry, fullName: "Missing Receipt" } });
  expect(missing.status()).toBe(502);
  for (let index = 0; index < 5; index++) {
    const sent = await request.post(url, { data: { ...inquiry, email: "rate@example.test" } });
    expect(sent.ok()).toBeTruthy();
  }
  const limited = await request.post(url, { data: { ...inquiry, email: "rate@example.test" } });
  expect(limited.status()).toBe(429);
  expect(Number(limited.headers()["retry-after"])).toBeGreaterThan(0);
});
