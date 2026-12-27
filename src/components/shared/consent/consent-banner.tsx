"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui";
import { analyticsEnabled } from "@/config/privacy";
import { saveConsent } from "@/lib/consent";
import { useConsent } from "./use-consent";

export function ConsentBanner() {
  const status = useConsent();
  const pathname = usePathname();
  // The policy has the same controls inline. Do not cover them with a banner.
  if (!analyticsEnabled || status !== "unset" || pathname === "/cookie-policy") return null;

  return (
    <aside aria-labelledby="consent-banner-title" className="fixed inset-x-3 bottom-3 z-dialog max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-xl border border-border-strong bg-background p-5 shadow-xl sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[28rem]">
      <div className="flex items-start gap-3">
        <ShieldCheck size={25} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
        <div>
          <h2 id="consent-banner-title" className="typography-h4">Your privacy, your choice.</h2>
          <p className="typography-body-small mt-2 text-muted-foreground">With your permission, we measure website usage and performance to improve the experience. Optional measurement is off until you choose.</p>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-1 gap-2 min-[380px]:grid-cols-2">
        <Button variant="outline" onClick={() => saveConsent("rejected")}>Reject optional</Button>
        <Button variant="outline" onClick={() => saveConsent("accepted")}>Accept analytics</Button>
      </div>
      <Link href="/cookie-policy#preferences" className="typography-body-small mt-4 inline-flex text-primary underline underline-offset-4">Manage preferences and learn more</Link>
    </aside>
  );
}
