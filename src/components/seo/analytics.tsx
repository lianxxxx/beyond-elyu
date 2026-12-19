// Site analytics, production only so localhost visits don't pollute the numbers.
//
// - Google Tag Manager: loads GA4. The GA4 "Google tag" (G-...) lives inside
//   the GTM container, not here, so pageviews are never counted twice. Don't
//   add <GoogleAnalytics /> or a gtag.js script next to this.
//   Client-side route changes are picked up by GA4 Enhanced measurement
//   ("Page changes based on browser history events").
// - Microsoft Clarity: heatmaps and session recordings.

import Script from "next/script";
import { GoogleTagManager } from "@next/third-parties/google";

// tagmanager.google.com > the Elyu container > container ID (top bar).
const GTM_ID = "GTM-W86PJ54B";

// clarity.microsoft.com > the Elyu project > Settings > Overview > Project ID.
const CLARITY_PROJECT_ID = "zk28l6ylbp";

export function Analytics() {
  if (process.env.NODE_ENV !== "production") {
    return null;
  }

  return (
    <>
      {GTM_ID && <GoogleTagManager gtmId={GTM_ID} />}
      {CLARITY_PROJECT_ID && (
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");`}
        </Script>
      )}
    </>
  );
}
