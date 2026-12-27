import { analyticsEnabled } from "@/config/privacy";
import { getConsentStatus } from "@/lib/consent";

// Never send arbitrary query strings, fragments, mailto links or URLs outside
// this site. Provider callbacks re-check consent for every event, including
// callbacks retained by already loaded scripts after withdrawal.
export function analyticsPageUrl(url: string, origin: string): string | null {
  try {
    const parsed = new URL(url, origin);
    if (parsed.origin !== origin || !["http:", "https:"].includes(parsed.protocol)) return null;
    parsed.search = "";
    parsed.hash = "";
    return parsed.toString();
  } catch {
    return null;
  }
}

export function filterMeasurement<T extends { url: string }>(event: T): T | null {
  if (!analyticsEnabled || getConsentStatus() !== "accepted" || typeof window === "undefined") return null;
  const url = analyticsPageUrl(event.url, window.location.origin);
  return url ? { ...event, url } : null;
}
