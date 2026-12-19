# Style With Grace Events, version 2

A Next.js website for Kouri’s event planning and design business in Palmdale, serving Los Angeles and the Antelope Valley. The site includes an inspiration gallery, service and About pages, an inquiry form, and privacy information.

The site takes its black, gold, and white interface palette from the supplied logo reference. The hero headline uses the Great Vibes script from the circular monogram. This preview displays the celebration photographs in full color. The monogram is a temporary redraw based on the reference images.

## Run locally

Use Node.js 22 or later.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. With the example configuration, the inquiry page directs visitors to the bookings email. The site defaults to noindex and analytics are off.

## Configure inquiries

1. Verify a sending domain in the Resend account and create a server-side API key.
2. Set `RESEND_API_KEY` and `RESEND_FROM_EMAIL` in the hosting project. The sender can be a verified address or a display name with that address. The submission recipient is `Bookings@stylewithgraceevents.com`, configured in `src/lib/business.ts`. The visitor’s email is used as Reply-To.
3. To share rate limits across server instances, set both `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. Without Redis, limits apply per application process. Vercel’s forwarded client-IP header is used on Vercel. On another trusted proxy, `INQUIRY_TRUSTED_IP_HEADER` can name the header that proxy overwrites with the client IP.
4. Verify provider acceptance with an approved test sender and inbox before accepting customer inquiries. The included browser suite uses a local provider stub. It makes zero requests to the Resend email endpoint.

The endpoint limits payload size, validates and normalizes the submitted fields, and sends a plain-text message. The browser reuses its idempotency key when retrying the same inquiry. Rate counters store hashed email and, where available, IP identifiers for 15 minutes.

## Test and build

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

The Playwright suite starts two production servers on ports 3100 and 3101. Use `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to select a compatible installed Chromium. The tests cover the requested widths, links and image loads, keyboard and touch interactions, automated accessibility, form validation, and provider acceptance and failure states.

See [TESTING.md](TESTING.md) for the browser and Lighthouse results.

## Deploy to Vercel

Import the project as a Next.js application, select Node.js 22 or newer, and add the variables from `.env.example` to the appropriate environments. Set `SITE_URL` to the approved canonical origin. Keep `SITE_INDEXABLE=false` in preview and staging. Once the owner approves launch, set `SITE_INDEXABLE=true` in production and redeploy. Standard Node hosts can use `npm run build` and `npm run start`.

Set `NEXT_PUBLIC_BASE_PATH` at build and runtime only when mounting a private preview under a subpath such as `/v2`. The standard build serves at the host root.

To enable tracking after approval, enable Vercel Web Analytics for the project, set `NEXT_PUBLIC_ENABLE_ANALYTICS=true`, and redeploy. Pageview URLs omit query strings. Attribution records the referring hostname and eligible UTM values. Form answers stay out of analytics. The privacy page reflects the configured tracking state.

## Update the content

- Edit the business information and contact destinations in `src/lib/business.ts`.
- Edit celebration concepts, approved service descriptions, FAQs, and the proposed process in `src/lib/content.ts`.
- Add optimized local files under `public/images/`. Update `src/lib/images.ts` with descriptive alt text, source, credit, focal point, usage permission, and concept or portfolio status.
- Use the `verifiedContribution` field when Kouri confirms her role in a real event. The collection page displays portfolio photographs and concepts in their own sections.
- Replace the temporary wordmark in `src/components/brand.tsx` and update the favicon and share image with approved brand artwork.

The seven event photographs are AI-generated illustrations. The About page uses a tablescape detail for its supporting image. The desktop and mobile mockups and the original brand photography were unavailable, so the initial layout follows the written design brief.

## Owner review

See [OWNER-REVIEW.md](OWNER-REVIEW.md) for the assets, business information, and launch settings to confirm.
