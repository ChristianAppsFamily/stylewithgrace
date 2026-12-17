import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Suspense, type ReactNode } from "react";
import { Footer, Header } from "@/components/site-frame";
import { StickyInquiry } from "@/components/navigation";
import { SiteAnalytics } from "@/components/site-analytics";
import { business, indexable } from "@/lib/business";
import { images } from "@/lib/images";
import "./globals.css";

const display = localFont({
  src: "../../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-bricolage",
  display: "swap",
});

const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  applicationName: business.name,
  robots: { index: indexable, follow: indexable },
};

export const viewport: Viewport = { themeColor: "#FFFFFF", viewportFit: "cover" };

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": business.siteUrl + "/#business",
  name: business.name,
  url: business.siteUrl,
  description: business.description,
  email: business.email,
  image: business.siteUrl + images.social.src,
  sameAs: [business.instagramUrl],
  areaServed: [
    { "@type": "City", name: "Los Angeles" },
    { "@type": "Place", name: "Antelope Valley" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={display.variable + " " + manrope.variable}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <div className="site-shell">
          <Header />
          <main className="min-w-0" id="main-content" tabIndex={-1}>{children}</main>
          <Footer />
          <StickyInquiry />
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        {process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true" && <Suspense><SiteAnalytics /></Suspense>}
      </body>
    </html>
  );
}
