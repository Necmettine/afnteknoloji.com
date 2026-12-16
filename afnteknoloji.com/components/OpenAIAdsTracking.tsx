"use client";

import { useEffect } from "react";
import { syncOpenAIAdsConsent, trackOpenAIAdsEvent } from "@/components/openaiAdsPixel";

function trackContactLink(event: MouseEvent) {
  if (event.type === "auxclick" && event.button !== 1) return;
  if (!(event.target instanceof Element)) return;

  const link = event.target.closest<HTMLAnchorElement>("a[href]");
  if (!link) return;

  const destination = new URL(link.href, window.location.href);
  if (destination.protocol === "tel:") {
    trackOpenAIAdsEvent("phone_click");
  } else if (
    destination.protocol === "https:" &&
    (destination.hostname === "wa.me" || destination.hostname === "api.whatsapp.com")
  ) {
    trackOpenAIAdsEvent("whatsapp_click");
  }
}

export default function OpenAIAdsTracking() {
  useEffect(() => {
    syncOpenAIAdsConsent();
    window.addEventListener("afn-cookie-consent-changed", syncOpenAIAdsConsent);
    const syncConsentFromStorage = (event: StorageEvent) => {
      if (event.key === "afn-cookie-consent" || event.key === null) {
        syncOpenAIAdsConsent();
      }
    };
    window.addEventListener("storage", syncConsentFromStorage);
    document.addEventListener("click", trackContactLink, true);
    document.addEventListener("auxclick", trackContactLink, true);

    return () => {
      window.removeEventListener("afn-cookie-consent-changed", syncOpenAIAdsConsent);
      window.removeEventListener("storage", syncConsentFromStorage);
      document.removeEventListener("click", trackContactLink, true);
      document.removeEventListener("auxclick", trackContactLink, true);
    };
  }, []);

  return null;
}
