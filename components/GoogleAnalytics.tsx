import Script from "next/script";

// GA4 Enhanced Measurement handles Next.js history changes. Do not also
// send manual page_view events, which would count navigation twice.
export function GoogleAnalytics() {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return null;
  if (process.env.NODE_ENV !== "production") return null;
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") return null;

  return (
    <Script id="google-analytics" strategy="afterInteractive">
      {`
        if (["untouchdestination.com", "www.untouchdestination.com"].includes(location.hostname)) {
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${id}');
          const script = document.createElement('script');
          script.async = true;
          script.src = 'https://www.googletagmanager.com/gtag/js?id=${id}';
          document.head.appendChild(script);
        }
      `}
    </Script>
  );
}
