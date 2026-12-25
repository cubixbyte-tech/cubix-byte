import type { ReactNode } from "react";
import { SiteContainer } from "@/components/ui";
import { defaultPageCta } from "@/content/page-cta";
import { PageCta, type PageCtaProps } from "./page-cta";

const flow = "bottom-0 w-2/5 mask-l-from-40% md:w-1/3 lg:max-w-[42rem]";
const artworkStyles = {
  default: `${flow} opacity-10 md:opacity-20 lg:opacity-30`,
  subtle: `${flow} opacity-5 md:opacity-10 lg:opacity-15`,
  hero: "h-[clamp(26rem,48vw,42rem)] w-2/5 mask-b-from-70% mask-l-from-40% opacity-15 md:opacity-35 lg:opacity-60",
};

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
  cta = defaultPageCta,
}: {
  as?: "main" | "div";
  title?: ReactNode;
  children?: ReactNode;
  artwork?: keyof typeof artworkStyles | "none";
  cta?: PageCtaProps;
}) {
  const content = (
    <>
      {artwork !== "none" && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 right-0 z-base bg-[url('/artwork/signature-ribbons.webp')] bg-cover bg-center bg-no-repeat ${artworkStyles[artwork]}`}
        />
      )}
      <SiteContainer className="layout-section relative z-raised">
        {title !== undefined && <PageTitle>{title}</PageTitle>}
        {children ?? (
          <p className="typography-body max-w-[65ch] text-muted-foreground">
            This page shell is ready for the next approved implementation phase.
          </p>
        )}
      </SiteContainer>
      <PageCta {...cta} />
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
