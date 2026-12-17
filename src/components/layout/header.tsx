"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/container";

import { usePathname } from "next/navigation";

const pages = [
  ["/", "Home"],
  ["/approach", "Our Approach"],
  ["/stories", "Stories"],
  ["/about", "About Us"],
  ["/faq", "FAQ"],
];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <Container className="header-inner">
        <Link className="brand" href="/" onClick={() => setOpen(false)} aria-label="Unalone home">
          <Image src="/unalone-logo.jpeg" width={122} height={60} alt="Unalone" />
        </Link>
        <button className="menu-button" type="button" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen((value) => !value)}>
          <span /><span /><span />
        </button>
        <nav className={open ? "nav nav-open" : "nav"} aria-label="Main navigation">
          {pages.map(([href, title]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined} onClick={() => setOpen(false)}>
              {title}
            </Link>
          ))}
          <Link className="mobile-contact" href="/contact" onClick={() => setOpen(false)}>Contact Us</Link>
        </nav>
        <Link className="button header-cta" href="https://unalonehealth.com/call" onClick={() => setOpen(false)}>Book a Mind Audit</Link>
      </Container>
    </header>
  );
}



