import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";

const footerLinks = [
  { href: "/services", label: "Services" },
  { href: "/showcase", label: "Showcase" },
  { href: "/process", label: "How we work" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link
              className="brand-lockup brand-lockup-light"
              href="/"
              aria-label="CubixByte home"
            >
              <span className="brand-mark" aria-hidden="true" />
              <span className="brand-name">
                Cubix<span>Byte</span>
              </span>
            </Link>
            <p>Thoughtful software for the way your business really works.</p>
            <a className="footer-email" href="mailto:hello@cubixbyte.com">
              <Mail size={16} aria-hidden="true" /> hello@cubixbyte.com
            </a>
          </div>
          <div className="footer-links">
            <p className="eyebrow">Explore</p>
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
          <div className="footer-contact">
            <p className="eyebrow">Based in Lahore. Working everywhere.</p>
            <p>
              <MapPin size={16} aria-hidden="true" /> Lahore, Pakistan
            </p>
            <Link className="footer-cta" href="/contact">
              Tell Us About Your Plans{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© CubixByte. Built with care.</span>
          <span>Clear plans. Dependable delivery.</span>
        </div>
      </div>
    </footer>
  );
}
