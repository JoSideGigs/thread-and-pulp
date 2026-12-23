import Script from "next/script";
import { analyticsEnabled, GA_MEASUREMENT_ID } from "@/lib/analytics";

// Loads Google Analytics on every page. Page views, including moves between
// pages without a full reload, are recorded by Analytics itself.
export default function GoogleAnalytics() {
  if (!analyticsEnabled) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
      </Script>
    </>
  );
}
