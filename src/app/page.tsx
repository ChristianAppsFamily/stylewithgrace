import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HomeHero } from "@/components/home-hero";
import { CelebrationCard, ClosingInquiry, ProcessSection, SectionHeading, TextLink } from "@/components/editorial";
import { business } from "@/lib/business";
import { celebrations, serviceOptions } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Style With Grace Events | Event Planning & Design in Los Angeles and Antelope Valley",
  description: business.description,
  path: "/",
});

export default function HomePage() {
  const featured = celebrations.slice(0, 3);
  const allPortfolio = featured.every((celebration) => celebration.photographs[0].status === "portfolio");

  return (
    <>
      <HomeHero />
      <section className="container-site featured-section" aria-labelledby="featured-title">
        <div className="featured-heading">
          <SectionHeading id="featured-title" eyebrow={allPortfolio ? "Featured celebrations" : "Celebration inspiration"}
            title="Every celebration has its own style." />
          {!allPortfolio && <p className="featured-image-note" id="featured-image-note">Concept imagery shown for inspiration.</p>}
        </div>
        <div className="celebration-grid" aria-describedby={allPortfolio ? undefined : "featured-image-note"}>
          {featured.map((event) => <CelebrationCard key={event.slug} event={event} />)}
        </div>
      </section>
      <section className="container-site home-intro" aria-label="Kouri and her services">
        <div className="home-intro-grid">
          <div className="home-bio">
            <h2>Meet Kouri</h2>
            <p className="eyebrow">Owner of Style With Grace Events</p>
            <p>Based in Palmdale, Kouri brings event planning and design together to help clients celebrate the moments that matter across Los Angeles and the Antelope Valley.</p>
            <TextLink href="/about">More About Kouri</TextLink>
          </div>
          <div className="home-services">
            <h2>Support for your celebration.</h2>
            <ul>
              {serviceOptions.map(({ id, title }) => (
                <li key={id}>
                  <Link className="service-row" href={"/services#" + id}>
                    {title}<ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <ProcessSection />
      <ClosingInquiry />
    </>
  );
}
