import type { ReactNode } from "react";
import { SiteContainer } from "@/components/ui";

export function PageShell({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <main id="main-content" tabIndex={-1}>
      <SiteContainer className="layout-section">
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
