# Style With Grace Events version 2 testing

The second design uses white and deep plum with tangerine accents, upright Bricolage Grotesque headlines, offset hero panels, and a staggered desktop gallery. The original and redesigned sites are available as separate private previews.

## Verification

| Check | Result |
| --- | --- |
| Production builds at the root and under `/v2` | Passed |
| ESLint and TypeScript | Passed |
| Playwright Chromium | 17 tests passed |
| Responsive content routes | Checked at 320, 375, 390, 430, 768, 1024, and 1440 pixels |
| Automated axe WCAG A and AA checks | Zero violations on seven representative routes at 390 and 1440 pixels |

The browser suite verified the site’s links, image loads, accessible menus and gallery controls, footer contacts, and inquiry form states. The inquiry delivery scenarios used a local Resend stub. The mounted preview was also checked for image paths, directly linked pages, gallery dialogs, mobile inquiry navigation, and the unavailable form response.

The visual review used Chromium screenshots at 1440 × 1000 and 390 × 844, with additional checks at 1024 and 320 pixels. The final desktop headline keeps “Your moment.” together. The mobile viewport capture shows the sticky inquiry button. The full-page mobile capture hides the fixed button during capture to show the entire page.

## Lighthouse

Lighthouse 13.8.0 measured the local production preview at `/v2`.

| Preset | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | 98 | 100 | 100 | 66 | 2.5 s | 0 |
| Desktop | 100 | 100 | 100 | 66 | 0.5 s | 0 |

The only failed SEO check was crawlability. Search indexing is disabled for the private preview.

The photography is labeled as illustrative. The preview directs visitors to the bookings email until Resend credentials and a verified sender are configured.
