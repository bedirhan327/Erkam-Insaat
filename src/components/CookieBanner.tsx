"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

export const COOKIE_CONSENT_KEY = "erkam-cookie-consent";
export const COOKIE_CONSENT_EVENT = "erkam-cookie-consent";

export type CookieConsent = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  decidedAt: string;
};

export function readConsent(): CookieConsent | null {
  try {
    const raw = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as CookieConsent;
  } catch {
    return null;
  }
}

function writeConsent(value: Omit<CookieConsent, "necessary" | "decidedAt">) {
  const payload: CookieConsent = {
    necessary: true,
    analytics: value.analytics,
    marketing: value.marketing,
    decidedAt: new Date().toISOString(),
  };
  localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(payload));
  window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_EVENT, { detail: payload }));
  return payload;
}

export function CookieBanner() {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [manage, setManage] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const existing = readConsent();
    // Splash bitsin diye kısa gecikme
    const t = window.setTimeout(() => {
      setReady(true);
      setOpen(!existing);
      if (existing) {
        setAnalytics(existing.analytics);
        setMarketing(existing.marketing);
      }
    }, 4200);
    return () => window.clearTimeout(t);
  }, []);

  const dismiss = (next: { analytics: boolean; marketing: boolean }) => {
    writeConsent(next);
    setOpen(false);
    setManage(false);
  };

  if (!ready) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-[90] px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:px-5"
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "110%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-labelledby="cookie-title"
          aria-modal="false"
        >
          <div className="mx-auto max-w-5xl overflow-hidden rounded-t-2xl border border-white/12 bg-[#111111]/96 shadow-[0_-12px_48px_rgba(0,0,0,0.55)] backdrop-blur-md">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[#C9A84C]/70 to-transparent" />

            <div className="flex flex-col gap-5 p-5 md:flex-row md:items-stretch md:gap-8 md:p-6">
              <div className="min-w-0 flex-1">
                <h2
                  id="cookie-title"
                  className="text-lg font-semibold tracking-tight text-foreground md:text-xl"
                >
                  Çerez tercihlerinizi yönetin
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Zorunlu çerezler sitenin çalışması için gereklidir. Analitik, işlevsel ve
                  pazarlama çerezleri ile ilgili yurt dışı veri aktarımları yalnızca açık
                  rızanızla etkinleştirilir.{" "}
                  <Link
                    href="/cerez-politikasi"
                    className="text-gold-soft underline underline-offset-2 transition hover:text-gold"
                  >
                    Çerez Bildirimi
                  </Link>
                </p>

                <AnimatePresence initial={false}>
                  {manage && (
                    <motion.div
                      className="mt-4 space-y-3 border-t border-white/10 pt-4"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <label className="flex items-start justify-between gap-4 text-sm">
                        <span>
                          <span className="block font-medium text-foreground">Zorunlu</span>
                          <span className="text-muted">Site güvenliği ve temel işlevler</span>
                        </span>
                        <input
                          type="checkbox"
                          checked
                          disabled
                          className="mt-1 accent-[#C9A84C]"
                          aria-label="Zorunlu çerezler her zaman açık"
                        />
                      </label>
                      <label className="flex items-start justify-between gap-4 text-sm">
                        <span>
                          <span className="block font-medium text-foreground">Analitik</span>
                          <span className="text-muted">Kullanım ölçümü ve iyileştirme</span>
                        </span>
                        <input
                          type="checkbox"
                          checked={analytics}
                          onChange={(e) => setAnalytics(e.target.checked)}
                          className="mt-1 accent-[#C9A84C]"
                        />
                      </label>
                      <label className="flex items-start justify-between gap-4 text-sm">
                        <span>
                          <span className="block font-medium text-foreground">Pazarlama</span>
                          <span className="text-muted">Kişiselleştirilmiş içerik / reklam</span>
                        </span>
                        <input
                          type="checkbox"
                          checked={marketing}
                          onChange={(e) => setMarketing(e.target.checked)}
                          className="mt-1 accent-[#C9A84C]"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => dismiss({ analytics, marketing })}
                        className="mt-1 w-full rounded-full bg-[#C9A84C] px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-[#E8D5A3]"
                      >
                        Seçimleri kaydet
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex w-full shrink-0 flex-col gap-2.5 md:w-[220px]">
                <button
                  type="button"
                  onClick={() => setManage((v) => !v)}
                  className="rounded-full border border-white/70 bg-transparent px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-gold hover:text-gold"
                >
                  {manage ? "Gizle" : "Tercihleri yönet"}
                </button>
                <button
                  type="button"
                  onClick={() => dismiss({ analytics: false, marketing: false })}
                  className="rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-[#E8D5A3]"
                >
                  Yalnızca zorunlu
                </button>
                <button
                  type="button"
                  onClick={() => dismiss({ analytics: true, marketing: true })}
                  className="rounded-full bg-[#8B1E2D] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a5283a]"
                >
                  Kabul et
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
