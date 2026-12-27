"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";
import { analyticsEnabled } from "@/config/privacy";
import { ConsentBanner } from "./consent-banner";
import { useConsent } from "./use-consent";

// Do not load the SDK chunk until the optional measurement choice is granted.
const ConsentedMeasurement = dynamic(() => import("./consented-measurement").then((module) => module.ConsentedMeasurement), { ssr: false });

export function PrivacyControls() {
  return analyticsEnabled ? <EnabledPrivacyControls /> : null;
}

function EnabledPrivacyControls() {
  const consent = useConsent();

  return (
    <Suspense fallback={null}>
      <ConsentBanner />
      {consent === "accepted" && <ConsentedMeasurement />}
    </Suspense>
  );
}
