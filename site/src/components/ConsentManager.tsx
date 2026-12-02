"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Consent, onConsentChange, readConsent, track, writeConsent } from "@/lib/consent";

const GA_ID = process.env.NEXT_PUBLIC_GA4_ID || "";
const TAWK_SRC = process.env.NEXT_PUBLIC_TAWK_SRC || "";

function loadScript(src: string, id: string) {
  if (document.getElementById(id)) return;
  const s = document.createElement("script");
  s.id = id; s.async = true; s.src = src; s.crossOrigin = "anonymous";
  document.head.appendChild(s);
}

function startAnalytics() {
  if (!GA_ID || (window as unknown as { gtag?: unknown }).gtag) return;
  const w = window as unknown as { dataLayer: unknown[]; gtag: (...a: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() { // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", GA_ID, { anonymize_ip: true });
  loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`, "ga4");
}

function startChat() {
  if (!TAWK_SRC) return;
  loadScript(TAWK_SRC, "tawk");
}

function apply(c: Consent | null) {
  if (!c) return;
  if (c.analytics) startAnalytics();
  if (c.chat) startChat();
}

export default function ConsentManager() {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [chat, setChat] = useState(true);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const c = readConsent();
    if (c) { apply(c); setAnalytics(c.analytics); setChat(c.chat); } else setOpen(true);
    const off = onConsentChange(apply);
    const reopen = () => { const cur = readConsent(); setAnalytics(cur?.analytics ?? true); setChat(cur?.chat ?? true); setCustom(true); setOpen(true); };
    window.addEventListener("dgs-consent-open", reopen);
    // Delegated conversion tracking for any element with data-track
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement)?.closest?.("[data-track]") as HTMLElement | null;
      if (el) track(el.dataset.track!, { link_url: (el as HTMLAnchorElement).href || undefined, link_text: el.textContent?.trim().slice(0, 80) });
    };
    document.addEventListener("click", onClick);
    return () => { off(); window.removeEventListener("dgs-consent-open", reopen); document.removeEventListener("click", onClick); };
  }, []);

  useEffect(() => { if (open) dialogRef.current?.focus(); }, [open]);

  if (!open) return null;
  const save = (a: boolean, c: boolean) => { writeConsent({ analytics: a, chat: c }); setOpen(false); setCustom(false); };

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="false"
      aria-labelledby="consent-title"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-line bg-white shadow-[0_-8px_24px_rgb(15_42_68/0.12)] outline-none"
    >
      <div className="container-site py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <h2 id="consent-title" className="text-lg font-semibold">Cookies on this site</h2>
        <p className="mt-1 max-w-3xl text-sm">
          We use essential storage to run the site. With your permission we also use Google Analytics to understand visits and tawk.to for live chat. See our <Link href="/privacy-policy/" className="font-semibold text-action underline">privacy policy</Link>.
        </p>
        {custom && (
          <fieldset className="mt-4 space-y-2">
            <legend className="sr-only">Cookie preferences</legend>
            <label className="flex min-h-11 items-center gap-3 text-sm"><input type="checkbox" checked disabled className="h-5 w-5" /> Essential (always on)</label>
            <label className="flex min-h-11 items-center gap-3 text-sm"><input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="h-5 w-5 accent-[#1a6fa8]" /> Analytics (Google Analytics 4)</label>
            <label className="flex min-h-11 items-center gap-3 text-sm"><input type="checkbox" checked={chat} onChange={(e) => setChat(e.target.checked)} className="h-5 w-5 accent-[#1a6fa8]" /> Live chat (tawk.to)</label>
          </fieldset>
        )}
        <div className="mt-4 flex flex-wrap gap-3">
          {custom ? (
            <button type="button" onClick={() => save(analytics, chat)} className="min-h-11 rounded-full bg-action px-5 font-semibold text-white hover:bg-navy">Save preferences</button>
          ) : (
            <>
              <button type="button" onClick={() => save(true, true)} className="min-h-11 rounded-full bg-action px-5 font-semibold text-white hover:bg-navy">Accept all</button>
              <button type="button" onClick={() => save(false, false)} className="min-h-11 rounded-full border-2 border-ink px-5 font-semibold text-ink hover:bg-ink hover:text-white">Essential only</button>
              <button type="button" onClick={() => setCustom(true)} className="min-h-11 px-2 font-semibold text-action underline underline-offset-4">Customise</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
