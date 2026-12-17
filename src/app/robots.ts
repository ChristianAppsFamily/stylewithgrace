import type { MetadataRoute } from "next";
import { business, indexable } from "@/lib/business";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", ...(indexable ? { allow: "/", disallow: "/api/" } : { disallow: "/" }) },
    ...(indexable ? { sitemap: business.siteUrl + "/sitemap.xml" } : {}),
  };
}
