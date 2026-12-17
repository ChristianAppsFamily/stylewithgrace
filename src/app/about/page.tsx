import { BookingsLink, InstagramLink } from "@/components/brand";
import { ClosingInquiry, InquiryLink, Photograph } from "@/components/editorial";
import { business } from "@/lib/business";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Meet Kouri",
  description: "Meet Kouri, the owner of Style With Grace Events, offering personalized event planning and design from Palmdale, California.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="container-site about-section" aria-labelledby="about-title">
        <div className="about-copy">
          <p className="eyebrow small-rule">Palmdale, California</p>
          <h1 id="about-title">Meet Kouri</h1>
          <p className="about-subhead">The woman behind Style With Grace Events.</p>
          <p>Kouri owns Style With Grace Events, a boutique event planning and design business based in {business.base}. She helps clients celebrate the occasions that matter to them across Los Angeles and the Antelope Valley.</p>
          <p>Start with what you want your guests to feel and what makes the occasion yours. Kouri brings the planning and the visual details together around that idea.</p>
          <InquiryLink placement="about">Plan Your Celebration</InquiryLink>
          <div className="about-contact">
            <BookingsLink placement="about" />
            <InstagramLink placement="about" />
          </div>
        </div>
        <figure className="about-figure">
          <div><Photograph asset={images.brunchDetail} sizes="(min-width: 900px) 42vw, 92vw" /></div>
          <figcaption>Illustrative design concept</figcaption>
        </figure>
      </section>
      <ClosingInquiry />
    </>
  );
}
