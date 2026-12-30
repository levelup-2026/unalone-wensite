import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="footer">
      <Container className="footer-grid">
        <div>
          <Link className="brand footer-brand" href="/"><Image src="/unalone-logo.jpeg" width={122} height={60} alt="Unalone" /></Link>
          <p>A holistic mental wellness platform helping individuals understand deeper emotional patterns, overcome overthinking and build lasting emotional resilience through personalised mental rewiring.</p>
          <nav aria-label="Unalone social media" className="footer-social">
            <a href={process.env.INSTAGRAM_URL || "https://www.instagram.com/unalonehealth/"} aria-label="Instagram">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4.25" />
                <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href={process.env.FACEBOOK_URL || "https://www.facebook.com/"} aria-label="Facebook">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M14 22v-9h3l.5-3.5H14V7.3c0-1.1.3-1.8 1.9-1.8H18V2.2c-.7-.1-1.8-.2-3-.2-3.1 0-5 1.9-5 5.2v2.3H7V13h3v9z" />
              </svg>
            </a>
            <a href={process.env.LINKEDIN_URL || "https://www.linkedin.com/company/unalone-health/"} aria-label="LinkedIn">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <circle cx="5" cy="5" r="2.2" />
                <path d="M3 9h4v12H3zm6 0h3.8v1.65h.05C13.4 9.65 14.65 8.7 16.6 8.7c4 0 4.7 2.5 4.7 5.9V21h-4v-5.7c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H9z" />
              </svg>
            </a>
          </nav>
        </div>
        <div>
          <strong>Platform</strong>
          <Link href="/">Home</Link>
          <Link href="/approach">Our Approach</Link>
          <Link href="/about">About Us</Link>
          <Link href="/stories">Stories</Link>
          <Link href="/blogs">Blogs</Link>
          <Link href="/contact">Contact Us</Link>
        </div>
        <div>
          <strong>Company</strong>
          <Link href="/contact">Contact Us</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
          <Link href="/refund-policy">Refund Policy</Link>
          <Link href="/health-disclaimer">Health Disclaimer</Link>
        </div>
      </Container>
    </footer>
  );
}



