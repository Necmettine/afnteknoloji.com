"use client";

import { useEffect } from "react";
import Script from "next/script";

interface AnalyticsManagerProps {
  gtmId: string;
}

// Google Consent Mode v2: GTM her zaman yüklenir; çerez onayı yoksa
// analytics/ads depolama "denied" kalır ve Google etiketleri çerez YAZMADAN
// anonim sinyal gönderir (KVKK: onaysız çerez oluşmaz). Kullanıcı çerez
// bandında "Kabul et" derse consent "granted"a güncellenir ve tam ölçüme geçilir.
export default function AnalyticsManager({ gtmId }: AnalyticsManagerProps) {
  useEffect(() => {
    const syncConsent = () => {
      const granted = window.localStorage.getItem("afn-cookie-consent") === "accepted";
      const mode = granted ? "granted" : "denied";
      (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.("consent", "update", {
        ad_storage: mode,
        ad_user_data: mode,
        ad_personalization: mode,
        analytics_storage: mode,
      });
    };

    syncConsent();
    window.addEventListener("storage", syncConsent);
    window.addEventListener("afn-cookie-consent-changed", syncConsent as EventListener);

    return () => {
      window.removeEventListener("storage", syncConsent);
      window.removeEventListener("afn-cookie-consent-changed", syncConsent as EventListener);
    };
  }, []);

  if (!gtmId) {
    return null;
  }

  return (
    <Script id="gtm" strategy="afterInteractive">{`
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
        if (localStorage.getItem('afn-cookie-consent') === 'accepted') {
          gtag('consent', 'update', {
            ad_storage: 'granted',
            ad_user_data: 'granted',
            ad_personalization: 'granted',
            analytics_storage: 'granted'
          });
        }
      } catch (e) {}
      (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
      new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
      'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','${gtmId}');
    `}</Script>
  );
}
