import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { InquiryLink } from "@/components/editorial";
import { ImageGallery } from "@/components/image-gallery";
import { celebrations } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

type DetailProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return celebrations.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: DetailProps) {
  const { slug } = await params;
  const event = celebrations.find((item) => item.slug === slug);
  if (!event) notFound();
  return pageMetadata({ title: event.title, description: event.introduction, path: "/events/" + slug, photograph: event.photographs[0] });
}

export default async function CelebrationPage({ params }: DetailProps) {
  const { slug } = await params;
  const event = celebrations.find((item) => item.slug === slug);
  if (!event) notFound();

  const isConcept = event.photographs[0].status === "concept";
  const credits = [...new Set(event.photographs.map((asset) => asset.credit))].filter(Boolean);
  return (
    <article className="container-site event-detail">
      <Link className="back-link" href="/events"><ArrowLeft size={16} aria-hidden="true" /> Our Events</Link>
      <header className="event-heading">
        <p className="eyebrow small-rule">{isConcept ? "Celebration inspiration" : event.occasion}</p>
        <h1>{event.title}</h1>
        <p>{event.introduction}</p>
      </header>
      <ImageGallery photographs={event.photographs} />
      <div className="event-story">
        <div>
          <p className="eyebrow">Occasion</p>
          <p>{event.occasion}</p>
          {credits.length > 0 && <p className="image-credit">{credits.join(" · ")}</p>}
        </div>
        <div>
          <h2>In the details</h2>
          <p>{event.details}</p>
          {event.verifiedContribution && <p>{event.verifiedContribution}</p>}
          <InquiryLink placement="event_detail">Plan Your Celebration</InquiryLink>
        </div>
      </div>
    </article>
  );
}
