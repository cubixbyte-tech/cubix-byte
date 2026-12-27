import Link from "next/link";
import {
  ArrowUpRight,
  ChartNoAxesColumnIncreasing,
  Cloud,
  CodeXml,
  Cpu,
  Layers3,
  UsersRound,
  Headset,
  type LucideIcon,
} from "lucide-react";
import type { NavGroup, NavItem } from "@/config/navigation";
import type { ServiceCategoryId } from "@/content/services/registry";
import { cn } from "@/lib/utils";
import styles from "./site-header.module.css";

const categoryIcons: Record<ServiceCategoryId, LucideIcon> = {
  "software-engineering": CodeXml,
  "ai-automation": Cpu,
  "cloud-security-strategy": Cloud,
  "product-experience": Layers3,
  "engineering-delivery": UsersRound,
  "digital-growth": ChartNoAxesColumnIncreasing,
  "business-operations-support": Headset,
};

const descriptions: Record<string, string> = {
  services: "Find the right expertise for your next project.",
  industries: "Explore digital capabilities for your industry.",
  solutions: "Discover platforms built around real business needs.",
};

export function MegaMenu({
  group,
  pathname,
  expanded,
  onNavigate,
}: {
  group: NavGroup;
  pathname: string;
  expanded: boolean;
  onNavigate: () => void;
}) {
  const currentItem = group.items.find((item) => item.href === pathname);

  function renderLink(item: NavItem) {
    return (
      <li key={item.label}>
        <Link
          href={item.href}
          className={styles.menuLink}
          aria-current={item === currentItem ? "page" : undefined}
          onNavigate={onNavigate}
        >
          {item.label}
        </Link>
      </li>
    );
  }

  return (
    <div
      className={cn(
        styles.panel,
        group.categories ? styles.servicesPanel : styles.compactPanel,
      )}
      id={`${group.id}-menu`}
      aria-label={`${group.label} menu`}
      role="region"
      hidden={!expanded}
      aria-hidden={!expanded}
      inert={!expanded}
    >
      {group.href && (
        <div className={styles.intro}>
          <div className={styles.introCopy}>
            <p className="typography-label text-muted-foreground">Explore</p>
            <h2 className="typography-h4 mt-2">{group.label}</h2>
            <p className="typography-body mt-3 text-muted-foreground">
              {descriptions[group.id]}
            </p>
            <Link
              href={group.href}
              className={styles.overviewLink}
              aria-current={pathname === group.href ? "page" : undefined}
              onNavigate={onNavigate}
            >
              Explore all {group.label.toLowerCase()}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className={styles.introArtwork} aria-hidden="true" />
        </div>
      )}
      {group.categories ? (
        <div className={styles.categories}>
          {group.categories.map((category) => {
            const Icon = categoryIcons[category.id];
            return (
              <section key={category.id} className={styles.category}>
                <h3 className={styles.categoryHeading}>
                  {Icon && (
                    <span className={styles.categoryIcon}>
                      <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                  )}
                  {category.label}
                </h3>
                <ul className={styles.menuLinks}>
                  {category.items.map(renderLink)}
                </ul>
              </section>
            );
          })}
        </div>
      ) : (
        <ul className={styles.flatLinks}>{group.items.map(renderLink)}</ul>
      )}
    </div>
  );
}
