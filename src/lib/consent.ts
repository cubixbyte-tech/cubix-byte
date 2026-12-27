import { consentConfig } from "@/config/privacy";

export type ConsentChoice = "accepted" | "rejected";
export type ConsentStatus = ConsentChoice | "unset" | "pending";

type ConsentRecord = {
  version: number;
  choice: ConsentChoice;
  expiresAt: number;
};

const changeEvent = "cubixbyte:privacy-preferences";
let memoryRecord: ConsentRecord | undefined;
let memoryOnly = false;

export function parseConsent(raw: string | null, now = Date.now()): ConsentStatus {
  if (!raw) return "unset";
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") return "unset";
    const record = value as Partial<ConsentRecord>;
    if (
      record.version !== consentConfig.version ||
      (record.choice !== "accepted" && record.choice !== "rejected") ||
      typeof record.expiresAt !== "number" ||
      !Number.isFinite(record.expiresAt) ||
      record.expiresAt <= now ||
      record.expiresAt > now + consentConfig.maxAgeDays * 86400000
    ) return "unset";
    return record.choice;
  } catch {
    return "unset";
  }
}

export function getConsentStatus(): ConsentStatus {
  if (typeof window === "undefined") return "pending";
  if (memoryOnly) return parseConsent(memoryRecord ? JSON.stringify(memoryRecord) : null);
  try {
    return parseConsent(window.localStorage.getItem(consentConfig.storageKey));
  } catch {
    return parseConsent(memoryRecord ? JSON.stringify(memoryRecord) : null);
  }
}

export function getServerConsentStatus(): ConsentStatus {
  return "pending";
}

export function saveConsent(choice: ConsentChoice) {
  const record: ConsentRecord = {
    version: consentConfig.version,
    choice,
    expiresAt: Date.now() + consentConfig.maxAgeDays * 86400000,
  };
  memoryRecord = record;
  let persisted = false;
  try {
    window.localStorage.setItem(consentConfig.storageKey, JSON.stringify(record));
    memoryOnly = false;
    persisted = true;
  } catch {
    // If storage is unavailable, keep the explicit choice for this page
    // session only. An inaccessible old grant must not override a rejection.
    memoryOnly = true;
  }
  window.dispatchEvent(new Event(changeEvent));
  return persisted;
}

export function subscribeConsent(listener: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === consentConfig.storageKey || event.key === null) listener();
  };
  window.addEventListener(changeEvent, listener);
  window.addEventListener("storage", onStorage);
  window.addEventListener("focus", listener);
  const timer = window.setInterval(listener, 30000);
  return () => {
    window.removeEventListener(changeEvent, listener);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("focus", listener);
    window.clearInterval(timer);
  };
}
