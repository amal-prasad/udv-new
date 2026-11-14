# Production SEO rollout — 13 November 2026

This supersedes the domain/account instructions in offsite-checklist.md.

## Diagnosis

The live custom-domain homepage canonical, robots sitemap reference and all 20
sitemap URLs point to udv-new.vercel.app. These signals can make Google prefer the
Vercel URL. No homepage noindex directive or blocking robots rule was found.
Search Console is needed to confirm Google's selected canonical and coverage.

## Hosting: perform in this order

1. Vercel → udv-new → Settings → Domains: connect `untouchdestination.com` directly
   to Production; remove its current redirect to `www.untouchdestination.com`.
2. Configure www to permanently redirect to the apex in Vercel. Alternatively,
   after step 1, set `ENABLE_WWW_REDIRECT=true` in Production and deploy the app
   redirect. Never enable it while the reverse hosting redirect remains.
3. Deploy this code. The known production alias `udv-new.vercel.app` redirects to
   the apex, preserving paths and queries. Other preview domains remain available;
   retain Vercel's preview indexing protection.
4. The canonical origin is fixed in lib/site-config.ts. The old
   NEXT_PUBLIC_SITE_URL environment variable is no longer used.
5. Confirm apex returns 200, www/production alias redirect to apex without loops.
6. Run `node scripts/check-seo.mjs https://untouchdestination.com` after deployment.

## Google Search Console

1. At https://search.google.com/search-console add Domain property
   `untouchdestination.com`; publish Google's exact DNS TXT value at the DNS
   provider, then Verify. This covers www and non-www.
2. Alternative: add URL-prefix property `https://untouchdestination.com/`, choose
   HTML tag verification and set GOOGLE_SITE_VERIFICATION to its content value
   in Vercel Production. Redeploy before clicking Verify.
3. In Sitemaps submit `https://untouchdestination.com/sitemap.xml`; confirm success.
4. Inspect homepage, /trips and destination guides; test live URLs and request
   indexing. Check user-declared and Google-selected canonicals after recrawling.
5. If the old Vercel property is owned, evaluate Google's Change of Address
   workflow after redirects are live. Keep the old alias redirect active.

## Google Analytics 4

1. At https://analytics.google.com create/select the owner's account and GA4
   property, then create a Web data stream for https://untouchdestination.com.
2. Set the G-… ID as NEXT_PUBLIC_GA_MEASUREMENT_ID in Production and redeploy.
3. Enhanced measurement → Page views → Advanced: enable page loads and page
   changes based on browser history. The code relies on these automatic events;
   do not add duplicate manual page_view tracking or a second GTM installation.
4. Confirm page load and internal navigation events/URLs in Realtime/DebugView.
   Missing/invalid IDs, development and Vercel Preview builds do not load GA.

## Bing Webmaster Tools

1. At https://www.bing.com/webmasters import the verified Search Console property,
   or manually add https://untouchdestination.com.
2. For HTML verification set BING_SITE_VERIFICATION to the supplied msvalidate.01
   content value in Production, redeploy, then verify.
3. Submit https://untouchdestination.com/sitemap.xml and confirm processing.

## AI-readable files, Scorebadge and Product Hunt

- /llms.txt and /llm.txt share a generated text index of the 20 public pages.
  This is an optional discovery aid, not a guarantee of AI citations or ranking.
- The footer embeds the real Scorebadge SVG and links to the provider's report.
  Its current status is **not scanned**. Sign in at https://scorebadge.com with
  the owner's email and scan AFTER deployment. No score is hardcoded.
- Product Hunt is a weak fit for the current travel-service/itinerary website.
  Revisit when launching a distinct travel app/product. Accurate travel listings
  and a legitimate Google Business Profile are more relevant next steps.
- Update existing social/business profile website links to the canonical URL.

## Account-dependent work still outstanding

Vercel domain changes and deployment, DNS verification, creating GA4/Search Console/
Bing properties, sitemap submission and the Scorebadge scan. Local code changes
do not perform those account actions. Configuration values are in `.env.example`.

## References

- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- https://support.google.com/webmasters/answer/9008080
- https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl
- https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications
- https://www2.bing.com/webmasters/help/add-and-verify-site-12184f8b
- https://llmstxt.org/
- https://help.producthunt.com/en/articles/9883485-product-hunt-featuring-guidelines
