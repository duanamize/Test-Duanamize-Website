"use client";

import { openConsentSettings } from "@/features/consent/consent";

export default function CookieSettingsLink() {
  return (
    <button
      type="button"
      onClick={openConsentSettings}
      className="inline-flex min-h-10 items-center hover:text-action hover:underline"
    >
      Cookie settings
    </button>
  );
}
