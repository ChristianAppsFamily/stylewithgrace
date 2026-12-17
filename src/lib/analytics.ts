type AnalyticsEvent =
  | "inquiry_cta_click"
  | "inquiry_form_start"
  | "inquiry_success"
  | "portfolio_view"
  | "instagram_click"
  | "email_click"
  | "visitor_attribution";

export function recordAnalytics(event: AnalyticsEvent, properties?: Record<string, string>) {
  if (process.env.NEXT_PUBLIC_ENABLE_ANALYTICS !== "true") return;
  void import("@vercel/analytics").then(({ track }) => track(event, properties)).catch(() => {});
}
