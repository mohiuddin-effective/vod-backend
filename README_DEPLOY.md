# Effective Education Hub — v14.56 deployment

Upload ALL files in this folder to the SITE ROOT (same folder, so sw.js can control the whole site):

| File | Purpose |
|---|---|
| index.html | The full app (v14.56) |
| sw.js | Service worker: cache-first static/fonts, stale-while-revalidate HTML, never touches API calls |
| og-image.jpg | 1200×630 social preview — PLACEHOLDER, replace with your own artwork (same filename) |
| robots.txt, sitemap.xml | Crawl hints (26 URLs). Domain assumed: https://effectiveeducationhub.com |

## Before going live
1. Serve over HTTPS (service workers require it).
2. Backend must expose POST /auth/forgot-password, /auth/verify-otp, /auth/reset-password (contract in the comment at the top of the forgot-password script). Until then the flow runs in clearly labelled Demo Mode.
3. If your domain differs, replace https://effectiveeducationhub.com in index.html, sitemap.xml, robots.txt.
4. Review claims: "Escrow protection", "free account", FAQ answers, "50,000+ learners".
5. Add real aggregateRating JSON-LD only once you have verified review counts.
6. Do not cache index.html with long max-age at the CDN (the service worker handles freshness); sw.js should be served with Cache-Control: no-cache.
