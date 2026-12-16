import { getGa4MeasurementId, getGtmId } from "@/lib/analytics";
import Script from "next/script";

/**
 * Loads the GA4 gtag.js snippet (manual install from Google Analytics).
 * Skipped when GTM is configured — then GA4 should be managed inside GTM only,
 * to avoid double-counting pageviews.
 */
export function GoogleAnalytics() {
  const ga4Id = getGa4MeasurementId();
  const gtmId = getGtmId();
  if (!ga4Id || gtmId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-config" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${ga4Id}');
        `}
      </Script>
    </>
  );
}
