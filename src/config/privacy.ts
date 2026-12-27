// Enable only after the hosting account, provider settings, privacy notice,
// consent behavior and release checks have been approved. Set in Production only.
export const analyticsEnabled =
  process.env.NODE_ENV === "production" &&
  process.env.NEXT_PUBLIC_CUBIXBYTE_ANALYTICS_ENABLED === "true";

export const consentConfig = {
  version: 1,
  storageKey: "cubixbyte.privacy-preferences",
  maxAgeDays: 180,
} as const;
