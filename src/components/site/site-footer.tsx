import Link from "next/link";
import { SiteContainer } from "@/components/ui";
import { footerColumns, footerContent, footerSocials } from "@/content/footer";
import { BrandLink } from "./brand-link";
import styles from "./site-footer.module.css";

const copyrightYear = new Date().getFullYear();

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <SiteContainer>
        <div className={styles.top}>
          <div className={styles.brand}>
            <BrandLink />
            <p className="typography-body text-muted-foreground">{footerContent.description}</p>
          </div>
          <div className={styles.socials}>
            <p className="typography-body-small text-muted-foreground">{footerContent.socialLabel}</p>
            <ul className={styles.socialList} aria-label="Social media">
              {footerSocials.map(({ label, href, path }) => (
                <li key={label}>
                  {href ? (
                    <a className={styles.socialIcon} href={href} aria-label={label}>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg>
                    </a>
                  ) : (
                    <span className={styles.socialIcon} role="img" aria-label={label} title={label}>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className={styles.main}>
          {footerColumns.map(({ title, links }) => (
            <nav className={styles.column} aria-label={`Footer ${title}`} key={title}>
              <h3 className={styles.columnHeading}>{title}</h3>
              <ul className={styles.links}>
                {links.map(({ label, href }) => (
                  <li key={label}><Link href={href}>{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className={styles.wordmarkWrap} aria-hidden="true">
          <div className={styles.wordmark}>Cubix<span>Byte</span></div>
        </div>
        <div className={styles.bottom}>
          <p>© {copyrightYear} {footerContent.copyright}</p>
        </div>
      </SiteContainer>
    </footer>
  );
}
