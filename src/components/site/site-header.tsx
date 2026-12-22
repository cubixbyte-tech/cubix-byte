"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ButtonLink } from "@/components/ui";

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
      <div className="container nav-wrap">
        <Link
          className="brand-lockup"
          href="/"
          aria-label="CubixByte home"
          onClick={() => setOpen(false)}
        >
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-name">
            Cubix<span>Byte</span>
          </span>
        </Link>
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
          <Link
            className="nav-mobile-cta"
            href="/contact"
            onClick={() => setOpen(false)}
          >
            Request a Private Consultation{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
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
      </div>
    </header>
  );
}
