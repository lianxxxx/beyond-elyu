// Microsoft Clarity: visitors, heatmaps, session recordings, and custom events
// (see trackEvent). Production only, so localhost visits don't pollute the
// numbers. Skipped while the ID is still empty.

import Script from "next/script";

// clarity.microsoft.com > the Elyu project > Settings > Overview > Project ID.
const CLARITY_PROJECT_ID = "zk28l6ylbp";

export function Analytics() {
  if (process.env.NODE_ENV !== "production" || !CLARITY_PROJECT_ID) {
    return null;
  }

  return (
    <Script id="microsoft-clarity" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){
          c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");`}
    </Script>
  );
}
