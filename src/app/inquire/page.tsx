import { BookingsLink, InstagramLink } from "@/components/brand";
import { PageIntro } from "@/components/editorial";
import { InquiryForm } from "@/components/inquiry-form";
import { getEmailConfig } from "@/lib/inquiry-delivery";
import { pageMetadata } from "@/lib/metadata";

export const dynamic = "force-dynamic";

const description = "Tell us a little about your event. We’d love to hear what you’re envisioning.";

export const metadata = pageMetadata({ title: "Inquire", description, path: "/inquire" });

export default async function InquiryPage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams;
  const selection = service === "event-planning" ? "Event Planning" : service === "event-design" ? "Event Design" : undefined;
  return (
    <>
      <PageIntro title="Let’s celebrate something beautiful." eyebrow="Inquire" description={description} />
      <div className="container-site inquiry-section">
        <InquiryForm connected={getEmailConfig() !== null} service={selection} />
        <aside className="inquiry-contact" aria-label="Contact Kouri">
          <BookingsLink placement="inquiry" />
          <InstagramLink placement="inquiry" />
        </aside>
      </div>
    </>
  );
}
