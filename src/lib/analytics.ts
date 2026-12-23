// Google Analytics (GA4). The Measurement ID is public by design: it appears
// in the page source of every site that uses Analytics.
export const GA_MEASUREMENT_ID = "G-DSFQVQP09Q";

// Record visits on the live site only, never on a developer's machine or a
// Vercel preview link, so test browsing does not end up in the reports.
export const analyticsEnabled =
  process.env.NODE_ENV === "production" &&
  (process.env.VERCEL_ENV === undefined ||
    process.env.VERCEL_ENV === "production");

type EventParams = Record<string, unknown>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// Safe to call anywhere in the browser: does nothing when Analytics is not
// loaded (previews, local development, or a visitor blocking it).
export function trackEvent(name: string, params: EventParams = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }
  window.gtag("event", name, params);
}
