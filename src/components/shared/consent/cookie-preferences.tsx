"use client";

import { useState } from "react";
import { Button } from "@/components/ui";
import { analyticsEnabled, consentConfig } from "@/config/privacy";
import { saveConsent, type ConsentChoice } from "@/lib/consent";
import { useConsent } from "./use-consent";

export function CookiePreferences() {
  const status = useConsent();
  const [notice, setNotice] = useState("");

  function choose(choice: ConsentChoice) {
    const persisted = saveConsent(choice);
    setNotice(persisted
      ? (choice === "accepted" ? "Optional analytics enabled." : "Optional analytics disabled.")
      : "Your choice applies to this page session only because browser storage is unavailable.");
  }

  return (
    <div className="rounded-xl border border-border bg-surface-muted p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border-strong pb-5">
        <div>
          <h3 className="typography-h4">Essential technologies</h3>
          <p className="typography-body-small mt-2 max-w-[52ch] text-muted-foreground">Technologies needed to deliver the site or remember your privacy choice, where used.</p>
        </div>
        <span className="typography-body-small font-semibold text-foreground">Always available</span>
      </div>
      <div className="pt-5">
        <h3 className="typography-h4">Analytics and performance</h3>
        {analyticsEnabled ? (
          <>
            <p className="typography-body-small mt-2 text-muted-foreground">Optional Vercel Web Analytics and Speed Insights. Choose whether to allow measurement. Your preference is remembered on this browser for up to {consentConfig.maxAgeDays} days.</p>
            <p className="typography-body-small mt-3 font-semibold text-foreground" aria-live="polite">Status: {status === "accepted" ? "Allowed" : status === "rejected" ? "Rejected" : "Not enabled"}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button variant="outline" onClick={() => choose("rejected")}>Reject optional</Button>
              <Button variant="outline" onClick={() => choose("accepted")}>Accept analytics</Button>
            </div>
            <p className="typography-body-small mt-3 text-muted-foreground" role="status">{notice}</p>
          </>
        ) : (
          <p className="typography-body-small mt-2 text-muted-foreground">Optional measurement is disabled on this deployment. There is nothing to enable or reject, and no preference needs to be stored by this site.</p>
        )}
      </div>
    </div>
  );
}
