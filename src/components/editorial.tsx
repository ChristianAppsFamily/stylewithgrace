import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { processSteps, type Celebration } from "@/lib/content";
import type { SiteImage } from "@/lib/images";
import { sitePath } from "@/lib/site-path";

export function InquiryLink({ children, placement, href = "/inquire", accent = false }: {
  children: ReactNode;
  placement: string;
  href?: string;
  accent?: boolean;
}) {
  return (
    <Link className={"button " + (accent ? "button--accent" : "button--ink")} href={href}
      data-analytics="inquiry_cta_click" data-placement={placement}>
      {children}<ArrowRight size={17} aria-hidden="true" />
    </Link>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link className="text-link" href={href}>
      {children}<ArrowUpRight size={16} aria-hidden="true" />
    </Link>
  );
}

export function Photograph({ asset, sizes, preload = false, className = "" }: {
  asset: SiteImage;
  sizes: string;
  preload?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={sitePath(asset.src)}
      alt={asset.alt}
      fill
      sizes={sizes}
      preload={preload}
      quality={preload ? 85 : 75}
      className={"photograph " + className}
      style={{ objectPosition: asset.focalPoint }}
    />
  );
}

export function SectionHeading({ title, eyebrow, id }: { title: ReactNode; eyebrow?: string; id?: string }) {
  return (
    <div className="section-heading">
      {eyebrow && <p className="eyebrow small-rule">{eyebrow}</p>}
      <h2 id={id}>{title}</h2>
    </div>
  );
}

export function PageIntro({ title, description, eyebrow }: { title: ReactNode; description?: string; eyebrow?: string }) {
  return (
    <div className="container-site page-intro">
      {eyebrow && <p className="eyebrow small-rule">{eyebrow}</p>}
      <h1>{title}</h1>
      {description && <p className="page-intro-description">{description}</p>}
    </div>
  );
}

export function CelebrationCard({ event, sizes = "(min-width: 1520px) 458px, (min-width: 768px) 30vw, 92vw" }: {
  event: Celebration;
  sizes?: string;
}) {
  return (
    <article>
      <Link className="celebration-card" href={"/events/" + event.slug}>
        <div className="celebration-image">
          <Photograph asset={event.photographs[0]} sizes={sizes} />
        </div>
        <div className="celebration-caption">
          <h3>{event.title}</h3>
          <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />
        </div>
      </Link>
    </article>
  );
}

export function ProcessSection() {
  return (
    <section className="process-section" aria-labelledby="process-title">
      <div className="container-site">
        <SectionHeading
          id="process-title" eyebrow="The experience"
          title="From your vision to your celebration."
        />
        <ol className="process-list">
          {processSteps.map((step, index) => (
            <li key={step.title}>
              <span className="process-number" aria-hidden="true">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ClosingInquiry() {
  return (
    <section className="closing-inquiry" aria-labelledby="closing-title">
      <div className="container-site closing-inner">
        <div className="closing-copy">
          <h2 id="closing-title">What are we celebrating?</h2>
          <p>Tell us about your occasion, your ideas, and the details you know so far.</p>
        </div>
        <InquiryLink placement="closing" accent>Plan Your Celebration</InquiryLink>
      </div>
    </section>
  );
}
