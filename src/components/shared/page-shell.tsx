import type { ReactNode } from "react";
import { SiteContainer } from "@/components/ui";
import { defaultPageCta } from "@/content/page-cta";
import { PageCta, type PageCtaProps } from "./page-cta";

import type { Artwork } from "@/config/artwork";
import { ArtworkFlow } from "./artwork-flow";

export function PageTitle({ children }: { children: ReactNode }) {
  return (
    <>
      <p className="typography-label mb-4 text-muted-foreground">CUBIXBYTE</p>
      <h1 className="typography-h1 mb-6 text-foreground">{children}</h1>
    </>
  );
}

export function PageShell({
  as = "main",
  title,
  children,
  artwork = "default",
  artworkScope = "page",
  cta = defaultPageCta,
}: {
  as?: "main" | "div";
  title?: ReactNode;
  children?: ReactNode;
  artwork?: Artwork;
  artworkScope?: "page" | "content";
  cta?: PageCtaProps;
}) {
  const continuous = typeof artwork === "object" && artwork.continuous;
  const connectedCta = continuous && artworkScope === "page";
  const pageContent = (
    <SiteContainer className="layout-section relative z-raised">
      {title !== undefined && <PageTitle>{title}</PageTitle>}
      {children ?? (
        <p className="typography-body max-w-[65ch] text-muted-foreground">
          This page shell is ready for the next approved implementation phase.
        </p>
      )}
    </SiteContainer>
  );
  const content = (
    <>
      <div className="relative isolate overflow-clip">
        {artworkScope === "content" ? (
          <div className="relative">
            {pageContent}
            {/* CSS anchors must precede the positioned artwork in source order. */}
            <div className="hidden md:block">
              <ArtworkFlow artwork={artwork} />
            </div>
          </div>
        ) : (
          <>
            {pageContent}
            {connectedCta && <PageCta {...cta} connected />}
            {/* CSS anchors must precede the positioned artwork in source order. */}
            <ArtworkFlow artwork={artwork} />
          </>
        )}
      </div>
      {!connectedCta && <PageCta {...cta} />}
    </>
  );

  const className = "relative isolate bg-background";
  return as === "div" ? (
    <div className={className}>{content}</div>
  ) : (
    <main id="main-content" tabIndex={-1} className={className}>
      {content}
    </main>
  );
}
