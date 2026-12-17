"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { recordAnalytics } from "@/lib/analytics";

const attributionFields = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

function recordAttribution() {
  try {
    if (sessionStorage.getItem("swg-visit")) return;
    const attribution: Record<string, string> = {};
    if (document.referrer) {
      const referrer = new URL(document.referrer);
      if (referrer.origin !== window.location.origin) attribution.referrer = referrer.hostname;
    }
    const params = new URLSearchParams(window.location.search);
    for (const field of attributionFields) {
      const value = params.get(field);
      if (value && /^[a-z0-9][a-z0-9_. -]{0,79}$/i.test(value)) attribution[field] = value;
    }
    sessionStorage.setItem("swg-visit", "1");
    if (Object.keys(attribution).length) recordAnalytics("visitor_attribution", attribution);
  } catch {
    // Browsers can block session storage. The website and form still work.
  }
}

export function SiteAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    recordAttribution();
    function trackClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[data-analytics]");
      const name = link?.dataset.analytics;
      if (name === "inquiry_cta_click" || name === "instagram_click" || name === "email_click") {
        recordAnalytics(name, { placement: link?.dataset.placement || "unknown" });
      }
    }
    document.addEventListener("click", trackClick);
    return () => document.removeEventListener("click", trackClick);
  }, []);

  useEffect(() => {
    if (pathname === "/events" || pathname.startsWith("/events/")) {
      recordAnalytics("portfolio_view", { path: pathname });
    }
  }, [pathname]);

  return (
    <Analytics beforeSend={(event) => {
      const url = new URL(event.url, window.location.origin);
      return { ...event, url: url.origin + url.pathname };
    }} />
  );
}
