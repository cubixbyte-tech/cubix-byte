"use client";

import { useSyncExternalStore } from "react";
import { getConsentStatus, getServerConsentStatus, subscribeConsent } from "@/lib/consent";

export function useConsent() {
  return useSyncExternalStore(subscribeConsent, getConsentStatus, getServerConsentStatus);
}
