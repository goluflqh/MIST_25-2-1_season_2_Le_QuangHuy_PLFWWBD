"use client";

import Script from "next/script";
import { useEffect } from "react";
import {
  getValidGaMeasurementId,
  resolveOutboundTrackingEvent,
  trackAnalyticsEvent,
} from "@/lib/analytics";

export default function Analytics() {
  const measurementId = getValidGaMeasurementId(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);

  useEffect(() => {
    if (!measurementId) return;

    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const href = anchor.getAttribute("href") || "";
      const eventName = resolveOutboundTrackingEvent(href);
      if (!eventName) return;

      trackAnalyticsEvent(eventName, {
        link_url: href,
      });
    };

    document.addEventListener("click", handleDocumentClick);
    return () => {
      document.removeEventListener("click", handleDocumentClick);
    };
  }, [measurementId]);

  if (!measurementId) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${measurementId}', { anonymize_ip: true });`}
      </Script>
    </>
  );
}
