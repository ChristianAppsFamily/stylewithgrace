import { PageIntro, TextLink } from "@/components/editorial";

export default function NotFound() {
  return (
    <>
      <PageIntro title="Page not found" description="The page you were looking for may have moved." />
      <div className="container-site not-found-actions">
        <TextLink href="/">Back to Home</TextLink>
        <TextLink href="/events">Explore Our Events</TextLink>
      </div>
    </>
  );
}
