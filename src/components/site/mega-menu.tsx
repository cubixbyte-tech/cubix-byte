import Link from "next/link";
import type { NavGroup } from "@/config/navigation";

export function MegaMenu({ group, onNavigate }: { group: NavGroup; onNavigate: () => void }) {
  const categories = group.categories ?? [{ label: "Explore", items: group.items }];
  return (
    <div className={`mega-menu mega-menu-${group.id}`} id={`${group.id}-menu`} role="region" aria-label={`${group.label} menu`}>
      <div className="mega-intro">
        <p className="typography-label text-muted-foreground">EXPLORE</p>
        <h2>{group.label}</h2>
        <p>Explore practical capabilities and focused solutions for growing teams.</p>
        {group.href && <Link href={group.href} onClick={onNavigate}>Explore all {group.label.toLowerCase()} <span aria-hidden="true">↗</span></Link>}
      </div>
      <div className="mega-categories">
        {categories.map((category) => (
          <section key={category.label} className="mega-category">
            <h3>{category.label}</h3>
            <div className="mega-links">
              {category.items.map((item) => <Link key={`${item.label}-${item.href}`} href={item.href} onClick={onNavigate}>{item.label}</Link>)}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
