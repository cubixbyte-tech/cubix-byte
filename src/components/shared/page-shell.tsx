import type { ReactNode } from "react";
import { SiteContainer } from "@/components/ui";

const flow = "bottom-0 w-2/5 mask-l-from-40% md:w-1/3 lg:max-w-[42rem]";
const artworkStyles = {
  default: `${flow} opacity-10 md:opacity-20 lg:opacity-30`,
  subtle: `${flow} opacity-5 md:opacity-10 lg:opacity-15`,
  hero: "h-[clamp(26rem,48vw,42rem)] w-2/5 mask-b-from-70% mask-l-from-40% opacity-15 md:opacity-35 lg:opacity-60",
};

export function PageShell({
  title,
  children,
  artwork = "default",
}: {
  title: ReactNode;
  children?: ReactNode;
  artwork?: keyof typeof artworkStyles | "none";
}) {
  return (
    <main id="main-content" tabIndex={-1} className="relative isolate bg-background">
      {artwork !== "none" && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 right-0 z-base bg-[url('/artwork/signature-ribbons.webp')] bg-cover bg-center bg-no-repeat ${artworkStyles[artwork]}`}
        />
      )}
      <SiteContainer className="layout-section relative z-raised">
        <p className="typography-label mb-4 text-muted-foreground">CUBIXBYTE</p>
        <h1 className="typography-h1 mb-6 text-foreground">{title}</h1>
        {children ?? (
          <p className="typography-body max-w-[65ch] text-muted-foreground">
            This page shell is ready for the next approved implementation phase.
          </p>
        )}
      </SiteContainer>
    </main>
  );
}
