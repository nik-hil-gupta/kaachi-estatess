import Script from "next/script";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID;
const SAFE_ID = /^[A-Z0-9-]+$/i;

/**
 * Loads Google Tag Manager or GA4 only when their IDs are configured.
 * If GTM is configured, GA4 should be set up inside GTM (GA4_ID is then ignored).
 */
export function Analytics() {
  if (GTM_ID && SAFE_ID.test(GTM_ID)) {
    return (
      <Script id="gtm" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});(function(d){var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';d.head.appendChild(s);})(document);`}
      </Script>
    );
  }
  if (GA4_ID && SAFE_ID.test(GA4_ID)) {
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA4_ID}',{anonymize_ip:true});`}
        </Script>
      </>
    );
  }
  return null;
}
