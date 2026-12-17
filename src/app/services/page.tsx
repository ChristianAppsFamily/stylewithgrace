import { Plus } from "lucide-react";
import { ClosingInquiry, InquiryLink, PageIntro, Photograph, ProcessSection } from "@/components/editorial";
import { serviceOptions, serviceQuestions } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Event Planning & Design Services",
  description: "Explore personalized event planning and design with Kouri in Los Angeles and the Antelope Valley. Request a personalized proposal for your celebration.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageIntro eyebrow="Services" title={<>Thoughtfully planned.<br />Beautifully designed.</>}
        description="Event planning and design for the way you want to gather." />
      <div className="container-site service-list">
        {serviceOptions.map((service) => (
          <section className="service-feature" id={service.id} key={service.id} aria-labelledby={service.id + "-title"}>
            <div className="service-feature-copy">
              <h2 id={service.id + "-title"}>{service.title}</h2>
              <p>{service.description}</p>
              <p className="proposal-note">Request a personalized proposal.</p>
              <InquiryLink placement={service.id} href={"/inquire?service=" + service.id}>{service.cta}</InquiryLink>
            </div>
            <figure className="service-figure">
              <div><Photograph asset={service.photograph} sizes="(min-width: 900px) 49vw, 92vw" /></div>
              <figcaption>{service.photograph.status === "concept" ? "Illustrative concept" : service.photograph.credit}</figcaption>
            </figure>
          </section>
        ))}
      </div>
      <ProcessSection />
      <section className="container-site faq-section" aria-labelledby="faq-title">
        <h2 id="faq-title">A few common questions</h2>
        <div className="faq-list">
          {serviceQuestions.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}<Plus size={19} strokeWidth={1.5} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <ClosingInquiry />
    </>
  );
}
