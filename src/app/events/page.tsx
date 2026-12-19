import { CelebrationCard, ClosingInquiry, PageIntro } from "@/components/editorial";
import { celebrations } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

const description = "Explore thoughtful details, expressive designs, and inspiration for life’s special moments.";
const collectionImageSizes = "(min-width: 1440px) 650px, (min-width: 768px) 46vw, 92vw";

export const metadata = pageMetadata({ title: "Our Events", description, path: "/events" });

export default function EventsPage() {
  const portfolio = celebrations.filter((item) => item.photographs[0].status === "portfolio");
  const concepts = celebrations.filter((item) => item.photographs[0].status === "concept");

  return (
    <>
      <PageIntro title="Celebrations with personality." description={description} eyebrow="Our Events" />
      <div className="container-site events-content">
        {portfolio.length > 0 && (
          <section className="event-collection" aria-labelledby="portfolio-title">
            <h2 id="portfolio-title">Featured celebrations</h2>
            <div className="celebration-grid">
              {portfolio.map((event) => <CelebrationCard key={event.slug} event={event} sizes={collectionImageSizes} />)}
            </div>
          </section>
        )}
        {concepts.length > 0 && (
          <section className="event-collection" aria-labelledby="inspiration-title">
            <div className="collection-heading">
              <h2 id="inspiration-title">Celebration inspiration</h2>
              <p>Illustrative concepts to help you imagine the details of your day.</p>
            </div>
            <div className="celebration-grid">
              {concepts.map((event) => <CelebrationCard key={event.slug} event={event} sizes={collectionImageSizes} />)}
            </div>
          </section>
        )}
      </div>
      <ClosingInquiry />
    </>
  );
}
