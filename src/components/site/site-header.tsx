"use client";

import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ButtonLink, SiteContainer } from "@/components/ui";
import { primaryNavigation } from "@/config/navigation";
import { BrandLink } from "./brand-link";
import { MegaMenu } from "./mega-menu";

const isCurrent = (pathname: string, href?: string) => Boolean(href && (pathname === href || pathname.startsWith(`${href}/`)));

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const disclosureRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  const closeAll = (restoreFocus = false) => {
    setOpen(null);
    setMobileGroup(null);
    setMobile(false);
    if (restoreFocus) requestAnimationFrame(() => menuToggleRef.current?.focus());
  };

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setOpen(null);
      setMobileGroup(null);
      setMobile(false);
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  useEffect(() => {
    const outside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) setOpen(null);
    };
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const active = open;
        setOpen(null);
        setMobileGroup(null);
        if (mobile) closeAll(true);
        else if (active) requestAnimationFrame(() => disclosureRefs.current[active]?.focus());
      }
    };
    document.addEventListener("mousedown", outside);
    document.addEventListener("keydown", keyboard);
    return () => { document.removeEventListener("mousedown", outside); document.removeEventListener("keydown", keyboard); };
  }, [mobile, open]);

  return (
    <header className="site-header" ref={headerRef}>
      <SiteContainer className="nav-wrap">
        <BrandLink onClick={() => closeAll()} />
        <button ref={menuToggleRef} className="menu-toggle" type="button" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile} aria-controls="primary-navigation" onClick={() => mobile ? closeAll(true) : setMobile(true)}>{mobile ? <X size={21} /> : <Menu size={21} />}</button>
        <nav id="primary-navigation" className={`primary-nav${mobile ? " is-open" : ""}`} aria-label="Main navigation">
          {primaryNavigation.map((item) => item.items.length ? (
            <div className={`nav-group${isCurrent(pathname, item.href) ? " is-active" : ""}`} key={item.id}>
              <button ref={(element) => { disclosureRefs.current[item.id] = element; }} type="button" className="nav-disclosure" aria-expanded={mobile ? mobileGroup === item.id : open === item.id} aria-controls={`${item.id}-menu`} aria-current={isCurrent(pathname, item.href) ? "page" : undefined} onClick={() => mobile ? setMobileGroup(mobileGroup === item.id ? null : item.id) : setOpen(open === item.id ? null : item.id)}>{item.label}<ChevronDown size={14} aria-hidden="true" /></button>
              {((mobile && mobileGroup === item.id) || (!mobile && open === item.id)) && <MegaMenu group={item} onNavigate={() => closeAll()} />}
            </div>
          ) : <Link className={isCurrent(pathname, item.href) ? "is-active" : undefined} key={item.id} href={item.href!} aria-current={pathname === item.href ? "page" : undefined} onClick={() => closeAll()}>{item.label}</Link>)}
          <ButtonLink className="nav-mobile-cta" href="/contact" variant="primary" onClick={() => closeAll()}>Start a project</ButtonLink>
        </nav>
        <ButtonLink className="nav-desktop-cta" href="/contact" variant="primary">Start a project</ButtonLink>
      </SiteContainer>
    </header>
  );
}
