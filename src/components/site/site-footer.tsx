import Link from "next/link";
import { ArrowUpRight, Mail, Send } from "lucide-react";
import { SiteContainer, ButtonLink, Eyebrow } from "@/components/ui";
import { company, serviceCategories, type NavItem } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { BrandLink } from "./brand-link";
import styles from "./site-footer.module.css";

const copyrightYear = new Date().getFullYear();

const explore: NavItem[] = [
  { label: "Our Work", href: "/work" },
  { label: "Industries", href: "/industries" },
  { label: "Platforms & Solutions", href: "/solutions" },
  { label: "Insights", href: "/insights" },
];

const legal: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Accessibility", href: "/accessibility" },
];

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div aria-hidden="true" className={styles.ctaArtwork} />
      <section className={styles.cta}>
        <SiteContainer>
          <div className={styles.ctaCopy}>
            <Eyebrow>Start with clarity</Eyebrow>
            <h2 className="typography-h2">Your next idea starts here.</h2>
            <p className="typography-body mt-4 text-muted-foreground">
              Partner with CubixByte to design, build and scale digital solutions
              that create real business impact.
            </p>
            <ButtonLink className="mt-6" href="/contact">
              Start a project <ArrowUpRight size={16} aria-hidden="true" />
            </ButtonLink>
          </div>
        </SiteContainer>
      </section>
      <SiteContainer className={styles.fullWidth}>
        <div className={styles.main}>
          <div className={styles.brand}>
            <BrandLink />
            <p className="typography-body mt-4 text-muted-foreground">
              Thoughtful software for the way your business really works.
            </p>
          </div>
          <FooterColumn
            title="Expertise"
            links={serviceCategories.map(({ label }) => ({ label, href: "/services" }))}
          />
          <FooterColumn title="Explore" links={explore} />
          <FooterColumn title="Company" links={company} />
          <nav className={styles.column} aria-label="Footer contact">
            <h3 className={styles.columnHeading}>Connect</h3>
            <ul className={styles.links}>
              <li>
                <a href={`mailto:${siteConfig.email}`} aria-label={`Email CubixByte at ${siteConfig.email}`}>
                  <Mail size={18} aria-hidden="true" />
                  <span className={styles.emailAddress}>{siteConfig.email}</span>
                  <span className={styles.emailLabel}>Email us</span>
                </a>
              </li>
              {siteConfig.linkedin && (
                <li><a href={siteConfig.linkedin}>LinkedIn</a></li>
              )}
              {siteConfig.github && (
                <li><a href={siteConfig.github}>GitHub</a></li>
              )}
              <li>
                <Link href="/contact">
                  <Send size={18} aria-hidden="true" /> Contact Us
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className={styles.bottom}>
          <p>© {copyrightYear} CubixByte. All rights reserved.</p>
          <nav aria-label="Legal">
            <ul className={styles.legal}>
              {legal.map((item) => (
                <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>

        <div className={styles.wordmarkWrap} aria-hidden="true">
          <div className={styles.wordmark}>Cubix<span>Byte</span></div>
        </div>
      </SiteContainer>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: NavItem[] }) {
  return (
    <nav className={styles.column} aria-label={`Footer ${title}`}>
      <h3 className={styles.columnHeading}>{title}</h3>
      <ul className={styles.links}>
        {links.map((link) => (
          <li key={link.label}><Link href={link.href}>{link.label}</Link></li>
        ))}
      </ul>
    </nav>
  );
}
