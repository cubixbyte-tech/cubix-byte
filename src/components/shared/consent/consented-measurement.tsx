"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { analyticsEnabled } from "@/config/privacy";
import { filterMeasurement } from "@/lib/analytics";
import { useConsent } from "./use-consent";

export function ConsentedMeasurement() {
  const consent = useConsent();
  if (!analyticsEnabled || consent !== "accepted") return null;
  return (
    <>
      <Analytics beforeSend={filterMeasurement} />
      <SpeedInsights beforeSend={filterMeasurement} />
    </>
  );
}
