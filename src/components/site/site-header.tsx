"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ButtonLink, SiteContainer } from "@/components/ui";
import { BrandLink } from "./brand-link";

const links = [
  { href: "/services", label: "Services" },
  { href: "/showcase", label: "Showcase" },
  { href: "/process", label: "How we work" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <SiteContainer className="nav-wrap">
        <BrandLink onClick={() => setOpen(false)} />
        <nav
          id="primary-navigation"
          className={`primary-nav${open ? " is-open" : ""}`}
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <ButtonLink
            className="nav-mobile-cta"
            href="/contact"
            size="small"
            variant="dark"
            onClick={() => setOpen(false)}
          >
            Request a Private Consultation{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </ButtonLink>
        </nav>
        <ButtonLink
          className="nav-desktop-cta"
          href="/contact"
          size="small"
          variant="dark"
        >
          Request a Private Consultation{" "}
          <ArrowUpRight size={16} aria-hidden="true" />
        </ButtonLink>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </SiteContainer>
    </header>
  );
}
