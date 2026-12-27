"use client";

import Link from "next/link";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ButtonLink, SiteContainer } from "@/components/ui";
import { primaryNavigation, type NavGroup } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { BrandLink } from "./brand-link";
import { MegaMenu } from "./mega-menu";
import styles from "./site-header.module.css";

// Match the desktop breakpoint in site-header.module.css.
const desktopQuery = "(min-width: 72rem)";
const desktopHoverQuery = `${desktopQuery} and (hover: hover) and (pointer: fine)`;

function isCurrent(pathname: string, href?: string) {
  return Boolean(href && (pathname === href || pathname.startsWith(`${href}/`)));
}

function isGroupCurrent(pathname: string, group: NavGroup) {
  return (
    isCurrent(pathname, group.href) ||
    group.items.some((item) => isCurrent(pathname, item.href))
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const disclosureRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const hoverCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function cancelHoverClose() {
    if (hoverCloseTimer.current !== null) {
      clearTimeout(hoverCloseTimer.current);
      hoverCloseTimer.current = null;
    }
  }

  function closeAll() {
    cancelHoverClose();
    setOpenGroup(null);
    setMobileOpen(false);
  }

  // Also close on history navigation where no header link was clicked.
  useEffect(() => {
    cancelHoverClose();
    const frame = requestAnimationFrame(() => {
      setOpenGroup(null);
      setMobileOpen(false);
    });
    return () => {
      cancelAnimationFrame(frame);
      cancelHoverClose();
    };
  }, [pathname]);

  useEffect(() => {
    const media = window.matchMedia(desktopQuery);
    function onBreakpointChange() {
      cancelHoverClose();
      const active = document.activeElement;
      if (active instanceof HTMLElement && headerRef.current?.contains(active)) {
        if (media.matches) {
          const trigger = openGroup ? disclosureRefs.current[openGroup] : null;
          (trigger ?? disclosureRefs.current.services)?.focus();
        } else {
          menuToggleRef.current?.focus();
        }
      }
      setOpenGroup(null);
      setMobileOpen(false);
    }
    function onOutside(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        cancelHoverClose();
        setOpenGroup(null);
        setMobileOpen(false);
      }
    }
    function onEscape(event: KeyboardEvent) {
      if (event.key !== "Escape" || (!openGroup && !mobileOpen)) return;
      cancelHoverClose();
      event.preventDefault();
      if (mobileOpen) {
        menuToggleRef.current?.focus();
        setMobileOpen(false);
      } else if (openGroup) {
        disclosureRefs.current[openGroup]?.focus();
      }
      setOpenGroup(null);
    }

    media.addEventListener("change", onBreakpointChange);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("keydown", onEscape);
    return () => {
      media.removeEventListener("change", onBreakpointChange);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("keydown", onEscape);
    };
  }, [openGroup, mobileOpen]);

  return (
    <header
      className={styles.header}
      ref={headerRef}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          closeAll();
        }
      }}
    >
      <SiteContainer className={styles.wrap}>
        <BrandLink onClick={closeAll} />
        <button
          ref={menuToggleRef}
          className={styles.toggle}
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="primary-navigation"
          onClick={() => {
            if (mobileOpen) {
              closeAll();
            } else {
              setMobileOpen(true);
            }
          }}
        >
          {mobileOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
        <nav
          id="primary-navigation"
          className={cn(styles.navigation, mobileOpen && styles.mobileOpen)}
          aria-label="Main navigation"
        >
          {primaryNavigation.map((item) => {
            const active = isGroupCurrent(pathname, item);
            const expanded = openGroup === item.id;
            return item.items.length ? (
              <div
                className={styles.group}
                key={item.id}
                onPointerEnter={(event) => {
                  if (event.pointerType !== "mouse" || !window.matchMedia(desktopHoverQuery).matches) return;
                  cancelHoverClose();
                  setOpenGroup(item.id);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType !== "mouse" || !window.matchMedia(desktopHoverQuery).matches) return;
                  cancelHoverClose();
                  const group = event.currentTarget;
                  // Allow the pointer to cross the gap between the trigger and panel.
                  const delay = parseFloat(getComputedStyle(group).getPropertyValue("--motion-duration-normal"));
                  hoverCloseTimer.current = setTimeout(() => {
                    hoverCloseTimer.current = null;
                    if (!group.contains(document.activeElement)) {
                      setOpenGroup((current) => current === item.id ? null : current);
                    }
                  }, delay);
                }}
                onBlur={(event) => {
                  if (
                    !mobileOpen &&
                    expanded &&
                    event.relatedTarget &&
                    !event.currentTarget.contains(event.relatedTarget)
                  ) {
                    setOpenGroup(null);
                  }
                }}
              >
                <button
                  ref={(element) => { disclosureRefs.current[item.id] = element; }}
                  type="button"
                  className={cn(styles.navItem, active && styles.active)}
                  aria-expanded={expanded}
                  aria-controls={`${item.id}-menu`}
                  onClick={(event) => {
                    cancelHoverClose();
                    // A mouse click should keep the panel already opened by hover visible.
                    const mouseClick = event.detail > 0 && window.matchMedia(desktopHoverQuery).matches;
                    setOpenGroup(mouseClick ? item.id : expanded ? null : item.id);
                  }}
                >
                  {item.label}
                  <ChevronDown className={styles.chevron} size={16} aria-hidden="true" />
                </button>
                <MegaMenu
                  group={item}
                  pathname={pathname}
                  expanded={expanded}
                  onNavigate={() => {
                    // Keep focus on a visible control when a same-page link closes the disclosure.
                    if (mobileOpen) menuToggleRef.current?.focus();
                    else disclosureRefs.current[item.id]?.focus();
                    closeAll();
                  }}
                />
              </div>
            ) : (
              <Link
                className={cn(styles.navItem, active && styles.active)}
                key={item.id}
                href={item.href!}
                aria-current={pathname === item.href ? "page" : undefined}
                onNavigate={() => {
                  if (mobileOpen) menuToggleRef.current?.focus();
                  closeAll();
                }}
              >
                {item.label}
              </Link>
            );
          })}
          <ButtonLink
            className={styles.mobileCta}
            href="/start-a-project"
            onClick={() => {
              menuToggleRef.current?.focus();
              closeAll();
            }}
          >
            Start a project <ArrowUpRight size={16} aria-hidden="true" />
          </ButtonLink>
        </nav>
        <ButtonLink className={styles.desktopCta} href="/start-a-project" onClick={closeAll}>
          Start a project <ArrowUpRight size={16} aria-hidden="true" />
        </ButtonLink>
      </SiteContainer>
    </header>
  );
}
