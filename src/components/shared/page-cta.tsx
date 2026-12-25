import { ArrowUpRight } from "lucide-react";
import { ButtonLink, Eyebrow, SiteContainer } from "@/components/ui";
import type { NavItem } from "@/config/navigation";
import styles from "./page-cta.module.css";

export type PageCtaProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryAction: NavItem;
  secondaryAction?: NavItem;
};

export function PageCta({
  connected,
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
}: PageCtaProps & { connected?: boolean }) {
  return (
    <section aria-labelledby="page-cta-title" className={styles.cta} data-connected={connected}>
      <SiteContainer>
        <div className={styles.ctaCopy}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h2 id="page-cta-title" className="typography-h2">{title}</h2>
          {description && (
            <p className={`${styles.description} typography-body mt-4 text-muted-foreground`}>
              {description}
            </p>
          )}
          <div className="mt-6 flex flex-wrap gap-4">
            <ButtonLink href={primaryAction.href}>
              {primaryAction.label} <ArrowUpRight size={16} aria-hidden="true" />
            </ButtonLink>
            {secondaryAction && (
              <ButtonLink variant="outline" href={secondaryAction.href}>
                {secondaryAction.label}
              </ButtonLink>
            )}
          </div>
        </div>
      </SiteContainer>
      <div aria-hidden="true" className={styles.ctaArtwork} />
    </section>
  );
}
