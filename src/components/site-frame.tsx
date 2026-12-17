import Link from "next/link";
import { business } from "@/lib/business";
import { BookingsLink, InstagramLink, Wordmark } from "@/components/brand";
import { DesktopNavigation, MobileNavigation } from "@/components/navigation";

export function Header() {
  return (
    <header className="site-header">
      <div className="container-site header-inner">
        <Wordmark />
        <DesktopNavigation />
        <MobileNavigation />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-site">
        <div className="footer-main">
          <div className="footer-brand">
            <Wordmark footer />
            <p>Event Planning &amp; Design</p>
          </div>
          <address className="footer-contact">
            <p>{business.serviceArea}</p>
            <BookingsLink placement="footer" />
            <InstagramLink placement="footer" />
          </address>
          <p className="footer-tagline">Your moment.<br /><span>Beautifully celebrated.</span></p>
        </div>
        <div className="footer-legal">
          <p>© {new Date().getFullYear()} {business.name}</p>
          <Link href="/privacy">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}
