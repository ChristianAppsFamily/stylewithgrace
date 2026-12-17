import type { MetadataRoute } from "next";
import { business } from "@/lib/business";
import { celebrations } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/events", "/services", "/about", "/inquire", "/privacy", ...celebrations.map(({ slug }) => "/events/" + slug)];
  return paths.map((path) => ({ url: business.siteUrl + path }));
}
