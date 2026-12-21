"use client";

export type Consent = { analytics: boolean; ts: number };
const KEY = "dgs-consent-v1";
const EVT = "dgs-consent-change";

export function readConsent(): Consent | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Consent) : null;
  } catch {
    return null;
  }
}

export function writeConsent(c: Omit<Consent, "ts">) {
  const value: Consent = { ...c, ts: Date.now() };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    /* storage blocked: consent lasts this page view */
  }
  window.dispatchEvent(new CustomEvent(EVT, { detail: value }));
}

/** useSyncExternalStore subscription: fires on saves in this tab and in other tabs. */
export function subscribeConsent(cb: () => void) {
  window.addEventListener(EVT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** useSyncExternalStore snapshot: the stored consent string, or null when none is saved. */
export function consentSnapshot(): string | null {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function onConsentChange(cb: (c: Consent) => void) {
  const h = (e: Event) => cb((e as CustomEvent<Consent>).detail);
  window.addEventListener(EVT, h);
  return () => window.removeEventListener(EVT, h);
}

export function openConsentSettings() {
  window.dispatchEvent(new Event("dgs-consent-open"));
}

type Gtag = (...args: unknown[]) => void;

/** Send a GA4 event if analytics consent was given and GA is loaded. */
export function track(event: string, params: Record<string, unknown> = {}) {
  const g = (window as unknown as { gtag?: Gtag }).gtag;
  if (g) g("event", event, params);
}
