import type { ReactNode } from "react";
import { SiteContainer } from "@/components/ui";

export function PageShell({
  title,
  children,
  artwork = "default",
}: {
  title: ReactNode;
  children?: ReactNode;
  artwork?: "default" | "subtle" | "none";
}) {
  return (
    <main id="main-content" tabIndex={-1} className="relative isolate bg-background">
      {artwork !== "none" && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-0 z-base w-2/5 bg-[url('/artwork/signature-ribbons.webp')] bg-cover bg-center bg-no-repeat mask-l-from-40% md:w-1/3 lg:max-w-[42rem] ${
            artwork === "subtle"
              ? "opacity-5 md:opacity-10 lg:opacity-15"
              : "opacity-10 md:opacity-20 lg:opacity-30"
          }`}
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
