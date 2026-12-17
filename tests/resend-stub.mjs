const originalFetch = globalThis.fetch;
const retried = new Set();

globalThis.fetch = async (resource, options) => {
  const url = resource instanceof Request ? resource.url : String(resource);
  if (url !== "https://api.resend.com/emails") return originalFetch(resource, options);

  const body = JSON.parse(options.body);
  const key = new Headers(options.headers).get("Idempotency-Key");
  await new Promise((resolve) => setTimeout(resolve, 325));

  if (
    body.from !== "inquiries@example.test" ||
    body.to.length !== 1 ||
    body.to[0] !== "Bookings@stylewithgraceevents.com" ||
    !body.reply_to.endsWith("@example.test") ||
    !body.subject.startsWith("New Event Inquiry — Milestone Birthday — ") ||
    !body.text.includes("Email: " + body.reply_to)
  ) {
    return Response.json({ message: "Unexpected test email payload" }, { status: 422 });
  }

  if (body.subject.endsWith("Missing Receipt")) return Response.json({});
  if (body.subject.endsWith("Provider Rejected")) return Response.json({ message: "Test rejection" }, { status: 503 });
  if (body.subject.endsWith("Retry Once") && !retried.has(key)) {
    retried.add(key);
    return Response.json({ message: "Test retry" }, { status: 503 });
  }
  return Response.json({ id: "mock-accepted", object: "email" });
};
