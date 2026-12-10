export const GOOGLE_ADS_ID = "AW-18613251707";
const LEAD_CONVERSION = `${GOOGLE_ADS_ID}/8GvDCM3sisUdEPvcvqtF`;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackLeadConversion() {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "conversion", {
    send_to: LEAD_CONVERSION,
    value: 1.0,
    currency: "INR",
  });
}
