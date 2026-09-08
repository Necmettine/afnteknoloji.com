"use client";

import { useEffect } from "react";
import Script from "next/script";

const CONSENT_KEY = "kurumsalitdestek-cookie-consent";
const CONSENT_EVENT = "kurumsalitdestek-cookie-consent-changed";

interface AnalyticsManagerProps {
  measurementId: string;
}

// Google Consent Mode v2: gtag her zaman yuklenir; cerez onayi yoksa
// analytics/ads depolama "denied" kalir ve GA cerez YAZMADAN anonim sinyal
// gonderir (KVKK: onaysiz cerez olusmaz). Kullanici "Kabul et" derse consent
// "granted"a guncellenir ve tam olcume gecilir.
export default function AnalyticsManager({ measurementId }: AnalyticsManagerProps) {
  useEffect(() => {
    const oncekiMod = { current: null as string | null };
    const syncConsent = () => {
      const mode = window.localStorage.getItem(CONSENT_KEY) === "accepted" ? "granted" : "denied";
      (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.("consent", "update", {
        ad_storage: mode,
        ad_user_data: mode,
        ad_personalization: mode,
        analytics_storage: mode,
      });
      // Kabul ANINDA bir page_view gonderilir: kabulden onceki goruntuleme onaysiz
      // gittigi icin raporlara girmez; gecise gondermezsek ilk sayfa hic sayilmaz.
      if (mode === "granted" && oncekiMod.current === "denied") {
        (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.("event", "page_view");
      }
      oncekiMod.current = mode;
    };

    syncConsent();
    window.addEventListener("storage", syncConsent);
    window.addEventListener(CONSENT_EVENT, syncConsent as EventListener);

    return () => {
      window.removeEventListener("storage", syncConsent);
      window.removeEventListener(CONSENT_EVENT, syncConsent as EventListener);
    };
  }, []);

  if (!measurementId || measurementId === "GA_PLACEHOLDER") {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        window.gtag = gtag;
        gtag('consent', 'default', {
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
          analytics_storage: 'denied',
          wait_for_update: 500
        });
        try {
          if (localStorage.getItem('kurumsalitdestek-cookie-consent') === 'accepted') {
            gtag('consent', 'update', {
              ad_storage: 'granted',
              ad_user_data: 'granted',
              ad_personalization: 'granted',
              analytics_storage: 'granted'
            });
          }
        } catch (e) {}
        gtag('js', new Date());
        gtag('config', '${measurementId}');
      `}</Script>
    </>
  );
}
