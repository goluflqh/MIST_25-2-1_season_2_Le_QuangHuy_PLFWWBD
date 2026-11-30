export type AnalyticsEventName =
  | "click_hotline"
  | "click_zalo"
  | "click_maps"
  | "generate_lead";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]+$/i;

export function getValidGaMeasurementId(rawValue: string | undefined): string | null {
  if (!rawValue) return null;
  const trimmed = rawValue.trim();
  return GA_MEASUREMENT_ID_PATTERN.test(trimmed) ? trimmed : null;
}

export function resolveOutboundTrackingEvent(href: string): AnalyticsEventName | null {
  const normalized = href.trim().toLowerCase();
  if (!normalized) return null;
  if (normalized.startsWith("tel:")) return "click_hotline";
  if (normalized.includes("zalo.me/")) return "click_zalo";
  if (normalized.includes("maps.app.goo.gl/") || normalized.includes("google.com/maps")) {
    return "click_maps";
  }
  return null;
}

export function trackAnalyticsEvent(
  eventName: AnalyticsEventName,
  params: Record<string, string | number | boolean | undefined> = {}
) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", eventName, {
    page_path: window.location.pathname,
    ...params,
  });
}
