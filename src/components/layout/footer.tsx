import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="footer">
      <Container className="footer-grid">
        <div>
          <Link className="brand footer-brand" href="/"><Image src="/unalone-logo.jpeg" width={122} height={60} alt="Unalone" /></Link>
          <p>Personalised support for mental well-being.</p>
        </div>
        <div>
          <strong>Platform</strong>
          <Link href="/">Home</Link>
          <Link href="/approach">Our Approach</Link>
          <Link href="/about">About Us</Link>
          <Link href="/stories">Stories</Link>
        </div>
        <div>
          <strong>Company</strong>
          <Link href="/contact">Contact Us</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/approach#privacy">Privacy</Link>
        </div>
      </Container>
    </footer>
  );
}



