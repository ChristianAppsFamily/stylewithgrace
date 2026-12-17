import localFont from "next/font/local";
import { MapPin } from "lucide-react";
import { business } from "@/lib/business";
import { images } from "@/lib/images";
import { InquiryLink, Photograph, TextLink } from "@/components/editorial";

const heroFont = localFont({
  src: "../../node_modules/@fontsource/baskervville/files/baskervville-latin-500-normal.woff2",
  weight: "500",
  style: "normal",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

export function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="home-title">
      <div className="container-site hero-layout">
        <div className="hero-copy">
          <p className="eyebrow small-rule">{business.serviceArea}</p>
          <h1 id="home-title" className={heroFont.className}>
            <span>Your moment.{" "}</span>
            <span>Beautifully celebrated.</span>
          </h1>
          <p className="hero-description">Event planning and design for your reason to gather.</p>
          <div className="hero-actions">
            <InquiryLink placement="hero" accent>Plan Your Celebration</InquiryLink>
            <TextLink href="/events">Explore Our Events</TextLink>
          </div>
          <p className="hero-location"><MapPin size={15} strokeWidth={1.7} aria-hidden="true" /> Based in {business.base}</p>
        </div>
        <figure className="hero-photo">
          <div className="hero-image">
            <Photograph asset={images.hero} sizes="(min-width: 1440px) 735px, (min-width: 900px) 52vw, 92vw" preload />
          </div>
          {images.hero.status === "concept" && <figcaption className="photo-label">Illustrative concept</figcaption>}
        </figure>
      </div>
    </section>
  );
}
