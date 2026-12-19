import Image from "next/image";
import Link from "next/link";
import { business } from "@/lib/business";
import { sitePath } from "@/lib/site-path";

export function Wordmark() {
  return (
    <Link className="wordmark" href="/" aria-label="Style With Grace Events home">
      <Image className="wordmark-mark" src={sitePath("/images/brand/monogram.png")} alt="" width={56} height={56} unoptimized />
      <span className="wordmark-copy">
        <span className="wordmark-name">{business.wordmark}{" "}</span>
        <span className="wordmark-events"><span>EVENTS</span></span>
      </span>
    </Link>
  );
}

export function InstagramLink({ placement }: { placement: string }) {
  return (
    <a
      className="instagram-link"
      href={business.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={business.instagramHandle + " on Instagram (opens in a new tab)"}
      data-analytics="instagram_click"
      data-placement={placement}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C8.741 0 8.333.014 7.053.072 5.775.13 4.903.334 4.14.631a5.89 5.89 0 0 0-2.125 1.384A5.89 5.89 0 0 0 .631 4.14C.334 4.903.13 5.775.072 7.053.014 8.333 0 8.741 0 12s.014 3.667.072 4.947c.058 1.278.262 2.15.559 2.913a5.89 5.89 0 0 0 1.384 2.125A5.89 5.89 0 0 0 4.14 23.37c.763.297 1.635.501 2.913.559 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c1.278-.058 2.15-.262 2.913-.559a5.89 5.89 0 0 0 2.125-1.384 5.89 5.89 0 0 0 1.384-2.125c.297-.763.501-1.635.559-2.913.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.058-1.278-.262-2.15-.559-2.913a5.89 5.89 0 0 0-1.384-2.125A5.89 5.89 0 0 0 19.86.631C19.097.334 18.225.13 16.947.072 15.667.014 15.259 0 12 0zm0 2.162c3.204 0 3.584.012 4.85.07 1.17.053 1.805.249 2.228.413a3.72 3.72 0 0 1 1.38.898c.42.42.68.82.898 1.38.164.423.36 1.058.413 2.228.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.053 1.17-.249 1.805-.413 2.228a3.72 3.72 0 0 1-.898 1.38c-.42.42-.82.68-1.38.898-.423.164-1.058.36-2.228.413-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.053-1.805-.249-2.228-.413a3.72 3.72 0 0 1-1.38-.898 3.72 3.72 0 0 1-.898-1.38c-.164-.423-.36-1.058-.413-2.228-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.053-1.17.249-1.805.413-2.228a3.72 3.72 0 0 1 .898-1.38c.42-.42.82-.68 1.38-.898.423-.164 1.058-.36 2.228-.413 1.266-.058 1.646-.07 4.85-.07zm0 3.676a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.846-10.405a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z"/>
      </svg>
      <span>{business.instagramHandle}</span>
    </a>
  );
}

export function BookingsLink({ placement }: { placement: string }) {
  return (
    <a className="bookings-link" href={"mailto:" + business.email} data-analytics="email_click" data-placement={placement}>
      {business.email}
    </a>
  );
}
