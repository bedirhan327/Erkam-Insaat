"use client";

import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/next";
import {
  COOKIE_CONSENT_EVENT,
  readConsent,
  type CookieConsent,
} from "@/components/CookieBanner";

/** Vercel Analytics — yalnızca analitik çerez izni verilince yüklenir */
export function ConsentAnalytics() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const sync = (consent: CookieConsent | null) => {
      setEnabled(Boolean(consent?.analytics));
    };
    sync(readConsent());

    const onConsent = (event: Event) => {
      const detail = (event as CustomEvent<CookieConsent>).detail;
      sync(detail ?? readConsent());
    };
    window.addEventListener(COOKIE_CONSENT_EVENT, onConsent);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, onConsent);
  }, []);

  if (!enabled) return null;
  return <Analytics />;
}
