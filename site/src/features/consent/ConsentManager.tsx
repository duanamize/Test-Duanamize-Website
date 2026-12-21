"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  Consent,
  consentSnapshot,
  onConsentChange,
  readConsent,
  subscribeConsent,
  track,
  writeConsent,
} from "@/features/consent/consent";

const GA_ID = process.env.NEXT_PUBLIC_GA4_ID || "";

function loadScript(src: string, id: string) {
  if (document.getElementById(id)) return;
  const s = document.createElement("script");
  s.id = id;
  s.async = true;
  s.src = src;
  s.crossOrigin = "anonymous";
  document.head.appendChild(s);
}

function startAnalytics() {
  if (!GA_ID || (window as unknown as { gtag?: unknown }).gtag) return;
  const w = window as unknown as { dataLayer: unknown[]; gtag: (...a: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", GA_ID, { anonymize_ip: true });
  loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`, "ga4");
}

function apply(c: Consent | null) {
  if (!c) return;
  // GA's documented opt-out flag: a withdrawal takes effect at once, without a reload
  if (GA_ID) (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = !c.analytics;
  if (c.analytics) startAnalytics();
}

export default function ConsentManager() {
  // undefined while prerendering, null when the visitor has not chosen yet
  const stored = useSyncExternalStore(subscribeConsent, consentSnapshot, () => undefined);
  const [reopened, setReopened] = useState(false);
  // Hides the banner for this page view even when storage is blocked and nothing was saved
  const [dismissed, setDismissed] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const open = reopened || (stored === null && !dismissed);

  useEffect(() => {
    apply(readConsent());
    const off = onConsentChange(apply);
    const reopen = () => {
      const cur = readConsent();
      setAnalytics(cur?.analytics ?? false);
      setCustom(true);
      setReopened(true);
    };
    window.addEventListener("dgs-consent-open", reopen);
    // Delegated conversion tracking for any element with data-track
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement)?.closest?.("[data-track]") as HTMLElement | null;
      if (el)
        track(el.dataset.track!, {
          link_url: (el as HTMLAnchorElement).href || undefined,
          link_text: el.textContent?.trim().slice(0, 80),
        });
    };
    document.addEventListener("click", onClick);
    return () => {
      off();
      window.removeEventListener("dgs-consent-open", reopen);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    if (open) dialogRef.current?.focus();
  }, [open]);

  if (!open) return null;
  const save = (a: boolean) => {
    writeConsent({ analytics: a });
    setDismissed(true);
    setReopened(false);
    setCustom(false);
  };

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="false"
      aria-labelledby="consent-title"
      className="anim-slide-up fixed inset-x-0 bottom-0 z-[60] border-t border-line bg-white shadow-[0_-8px_24px_rgb(15_42_68/0.12)] outline-none"
    >
      <div className="container-site py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <h2 id="consent-title" className="text-lg font-semibold">
          Cookies on this site
        </h2>
        <p className="mt-1 max-w-3xl text-sm">
          We use essential storage to run the site. With your permission we also use Google Analytics to understand
          visits. See our{" "}
          <Link href="/privacy-policy/" className="font-semibold text-action underline">
            privacy policy
          </Link>
          .
        </p>
        {custom && (
          <fieldset className="mt-4 space-y-2">
            <legend className="sr-only">Cookie preferences</legend>
            <label className="flex min-h-11 items-center gap-3 text-sm">
              <input type="checkbox" checked disabled className="h-5 w-5" /> Essential (always on)
            </label>
            <label className="flex min-h-11 items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="h-5 w-5 accent-action"
              />{" "}
              Analytics (Google Analytics 4)
            </label>
          </fieldset>
        )}
        <div className="mt-4 flex flex-wrap gap-3">
          {custom ? (
            <button
              type="button"
              onClick={() => save(analytics)}
              className="min-h-11 rounded-full bg-action px-5 font-semibold text-white hover:bg-navy"
            >
              Save preferences
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => save(true)}
                className="min-h-11 rounded-full bg-action px-5 font-semibold text-white hover:bg-navy"
              >
                Accept all
              </button>
              <button
                type="button"
                onClick={() => save(false)}
                className="min-h-11 rounded-full border-2 border-ink px-5 font-semibold text-ink hover:bg-ink hover:text-white"
              >
                Essential only
              </button>
              <button
                type="button"
                onClick={() => setCustom(true)}
                className="min-h-11 px-2 font-semibold text-action underline underline-offset-4"
              >
                Customise
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
