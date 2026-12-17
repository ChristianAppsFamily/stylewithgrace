import type { Metadata } from "next";
import { business } from "@/lib/business";
import { images, type SiteImage } from "@/lib/images";

export function pageMetadata({
  title, description, path, photograph = images.social,
}: {
  title: string;
  description: string;
  path: string;
  photograph?: SiteImage;
}): Metadata {
  const fullTitle = path === "/" ? title : title + " | " + business.name;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      title: fullTitle,
      description,
      url: path,
      siteName: business.name,
      locale: "en_US",
      images: [{ url: photograph.src, alt: photograph.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: photograph.src, alt: photograph.alt }],
    },
  };
}
