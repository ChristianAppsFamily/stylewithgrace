import { BookingsLink } from "@/components/brand";
import { PageIntro } from "@/components/editorial";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "Learn how Style With Grace Events uses and handles information you share when you inquire about a celebration.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const analyticsEnabled = process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true";
  return (
    <>
      <PageIntro title="Privacy Policy" description="How Style With Grace Events handles information you share through this website." />
      <div className="container-site prose-page">
        <section>
          <h2>Event inquiries</h2>
          <p>When you send an inquiry, we use your contact information and event details to reply and discuss your celebration. If you email us directly, we receive the information you include in your message.</p>
          <p>The online form uses Resend to deliver your submission to our bookings inbox when delivery is enabled. Our hosting provider processes requests to serve the site. The inquiry form temporarily uses hashed identifiers to limit repeat requests.</p>
        </section>
        <section>
          <h2>Site analytics</h2>
          {analyticsEnabled ? (
            <p>We use Vercel Web Analytics to understand visits, referral sources, campaign tags, and interactions such as inquiry starts, confirmed submissions, and contact clicks. We do not send form contents to analytics.</p>
          ) : (
            <p>Site analytics and conversion tracking are currently disabled.</p>
          )}
        </section>
        <section>
          <h2>Contact and privacy requests</h2>
          <p>To ask how long your information is kept, request a correction or deletion, or ask a privacy question, email <BookingsLink placement="privacy" />.</p>
        </section>
      </div>
    </>
  );
}
