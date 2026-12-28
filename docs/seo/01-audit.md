# DD Cookers — Complete SEO Audit

**Site:** https://www.ddcookers.com/
**Audit date:** 28 December 2026
**Stack:** Next.js 16.4.6 (App Router), React 19, Tailwind 4, deployed on Vercel
**Domain age:** Domain first registered ~20 December 2026 (per FirstIndexed launch record) — this is a **brand-new domain**, which sets realistic ranking timelines (months, not days).

---

## Executive summary

The site is in **unusually good technical shape** for a small-business website: every page returns 200, titles/descriptions/H1s are unique and well-formed, structured data is present and valid JSON, all images have alt text, redirects are consistent, HTTPS + HSTS are on, robots.txt and sitemap.xml work, there are no orphan pages, and Lighthouse scores are **100/100/100/100 on all 11 pages** (performance, accessibility, best practices, SEO).

The highest-impact problems are **not** classic technical errors — they are:

1. A **host mismatch** between the canonical/OG/sitemap/schema URLs (non-www) and the URL the site actually serves (www).
2. **Missing content depth** — no blog, no dedicated coverage of several high-intent service keywords.
3. **Local SEO gaps** — service-area coverage is thin in copy/schema; Google Business Profile consistency needs owner action.
4. **No measurement** — Google Search Console and GA4 are not connected (requires owner accounts).

---

## CRITICAL issues

### C1. Canonical/OG/sitemap/schema host mismatch (www vs non-www)
- **Evidence:** the site serves on `https://www.ddcookers.com` (all other host variants 308-redirect to www), but `SITE_URL = 'https://ddcookers.com'` in `src/lib/seo.ts` drives:
  - every `<link rel="canonical">` → `https://ddcookers.com/...`
  - every `og:url` / `og:image` → non-www
  - `sitemap.xml` `<loc>` entries → non-www
  - all JSON-LD `@id`/`url` → non-www
  - `robots.txt` `Sitemap:` line → `https://ddcookers.com/sitemap.xml`
- **Why it matters:** Google fetches a page at `www.` whose canonical points at a URL that 308-redirects back to `www.`. Canonical, sitemap and redirect signals disagree, which can delay consolidation and split signals between host variants.
- **Fix:** set `SITE_URL = 'https://www.ddcookers.com'` (single source of truth — everything derives from it). ✅ **Implemented 28 Dec 2026.**

### C2. Homepage H1 carries no search intent
- **Evidence:** H1 = "Great Cooking That Makes Your Special Days Unforgettable." — a slogan with no topic/geo signal, while the title targets "Wedding Caterers in Kanyakumari".
- **Why it matters:** the H1 is one of the strongest on-page relevance signals; title/H1 mismatch wastes an opportunity.
- **Fix:** rewrite H1 to lead with the primary keyword while keeping the brand voice. ✅ **Implemented 28 Dec 2026.**

### C3. No Google Search Console verification
- **Evidence:** `src/app/layout.tsx` contains `TODO(Google Search Console)` — no verification meta tag.
- **Why it matters:** without GSC there is no indexing feedback, no query data, no CWV field data, no manual-action monitoring.
- **Fix:** requires the owner's Google account. Setup instructions delivered in `docs/seo/04-roadmap.md` (Phase 12 deliverable). ⏳ **Owner action required.**

---

## HIGH-priority issues

### H1. No content/authority layer (no blog)
- The site has 11 service/transactional pages and zero informational content. Competitors (Al Arab Caters, Mass Catering) cover occasion/service long-tails with dedicated copy. Queries like "how to choose a wedding caterer", "banana leaf wedding meal", "wedding catering budget Tamil Nadu" have no target page.
- **Fix:** blog architecture + first articles. ✅ **Implemented 28 Dec 2026** (`/blog` + initial articles); remaining calendar in `docs/seo/04-roadmap.md`.

### H2. Thin service-area signals for local search
- Visible "Areas we serve" copy mentions only Nagercoil and Kovalam; `areaServed` schema lists `Kanyakumari, Nagercoil, Kovalam, Tamil Nadu`. The business explicitly claims **all of Kanyakumari district**, but key district towns (Marthandam, Thuckalay, Colachel) appear nowhere — despite being real search modifiers ("caterers in Marthandam").
- **Fix:** add the district towns to visible copy + `areaServed`, consistent with the existing "all of Kanyakumari district" claim. ✅ **Implemented 28 Dec 2026.**

### H3. Several page titles lack geo modifiers
- `/services/cooking` ("Bulk Cooking & Master Chef Services"), `/services/stall` ("Live Food Stalls & Counters"), `/menu`, `/gallery`, `/services`, `/services/catering` have no location term. Competitors put "in Nagercoil" in titles.
- **Fix:** add "in Kanyakumari" naturally, keeping every title ≤60 chars including `| DD Cookers`. ✅ **Implemented 28 Dec 2026.**

### H4. Google Business Profile consistency (owner action)
- A Google Maps listing exists for "DD Cookers" (6/20, Chukkuparai Therivilai; 5.0 from 4 reviews; category *Restaurant*).
- **Issues to fix with the owner:**
  - **Primary category should be "Caterer" / "Wedding caterer"**, not Restaurant — this is one of the strongest local ranking factors.
  - **Postal code conflict:** site says `629702`, Maps data says `629701` — must be verified and made identical everywhere (NAP consistency).
  - **Opening hours conflict:** Maps shows "Open 24 hours" (likely an unedited default); site says 09:00–22:00 daily. Correct the profile.
  - Profile should list the same services, service areas, phone (+91 85084 04151), website and photos as the site.
- ⏳ **Owner action required** — no API access available.

### H5. Geo coordinates in schema are approximate
- Schema used `8.0627, 77.5556` (town-level approximation) while the business's own Maps listing places it at `8.095458, 77.529238`.
- **Fix:** align schema `geo` with the actual listing coordinates for entity consistency. ✅ **Implemented 28 Dec 2026.**

### H6. No analytics/conversion tracking
- No GA4, no event tracking for phone/WhatsApp/booking CTAs (Phase 13). Requires the owner's GA4 property. Setup instructions in `docs/seo/04-roadmap.md`. ⏳ **Owner action required.**

---

## MEDIUM-priority issues

| # | Issue | Evidence | Fix |
|---|-------|----------|-----|
| M1 | Sitemap `lastmod` is the build date for every URL (not real content-change dates) | `src/app/sitemap.ts` uses `new Date()` | Acceptable short-term; revisit when content changes are tracked. Google may ignore lastmod if it never correlates with real changes. |
| M2 | `changefreq` / `priority` in sitemap | present | Ignored by Google; harmless. Kept for other engines. |
| M3 | Gallery/testimonial imagery is stock (Unsplash) | `images.unsplash.com` in CSP + page data | Original business photography will outperform stock for trust and image search. **Owner to supply photos** (existing client to-do). |
| M4 | Footer YouTube icon links to `youtube.com` homepage (placeholder) | `src/components/Footer.tsx` | Waiting on the real channel URL (client to-do). Placeholder outbound link to remove/replace then. |
| M5 | 404 page emits two conflicting robots metas (`index, follow` from layout + `noindex` injected for 404) | live 404 HTML | The HTTP 404 status prevents indexing regardless — cosmetic. Low risk. |
| M6 | `public/images/hero-bg.jpg` (176 KB) is unreferenced (only `hero-bg.png` is used) | grep | Dead asset; harmless (never shipped to users). Clean up when convenient. |
| M7 | No visible breadcrumb UI (schema breadcrumbs exist on most pages) | page source | Optional UX; schema breadcrumbs already help SERP display. |
| M8 | `booking` page has no FAQ schema (packages/services/contact do) | JSON-LD inventory | Only add FAQs where visible copy exists (rule: schema mirrors visible content). |

---

## LOW-priority / informational

- **L1.** `favicon.ico?e33825e32cf764ab` — Next-generated; fine.
- **L2.** HTTP→HTTPS uses 308 (permanent, method-preserving) — fine; all host/slash variants converge to `https://www.<path>` in one hop (verified: no redirect chains).
- **L3.** Trailing slash `/about/` → `/about` 308, matches canonical — consistent.
- **L4.** `robots.txt` correctly allows everything except `/admin/` and `/api/`; no CSS/JS/image blocking; references the sitemap.
- **L5.** No `hreflang` needed (single language, `lang="en"` set; Tamil fragments use `lang="ta"`).
- **L6.** `meta name="robots" index,follow` on all 11 pages; admin login carries a noindex safeguard + robots disallow.

---

## Verified-good checklist (Phase 1 items)

| Area | Status |
|------|--------|
| 1. Architecture | ✅ 11 clean URLs under `(site)` route group; API routes isolated |
| 2. Pages/URLs | ✅ all 200; no orphan pages (every page linked from nav/footer) |
| 3. Titles | ✅ unique, ≤60 chars incl. brand (geo gaps fixed — H3) |
| 4. Meta descriptions | ✅ unique, 136–154 chars (within 120–155) |
| 5. H1/H2/H3 | ✅ exactly one H1 per page; sane heading hierarchy (H2×2–7, H3 below) |
| 6. Image alts | ✅ 15/15 home, 91/91 menu, 20/20 gallery — zero missing alts |
| 7. Internal linking | ✅ nav + footer + contextual links; no orphans; blog links added |
| 8. Canonicals | ✅ present on all pages; **host fixed (C1)** |
| 9. robots.txt | ✅ correct, sitemap referenced |
| 10. sitemap.xml | ✅ valid, 11 URLs (+blog after Phase 8 build) |
| 11. Indexability | ✅ no accidental noindex on service pages |
| 12. noindex/nofollow | ✅ none on public pages; admin blocked |
| 13. Structured data | ✅ valid JSON on every page: CateringService, WebSite, BreadcrumbList, Menu, FAQPage, Service, AboutPage |
| 14. Open Graph | ✅ full OG + Twitter cards, 1200×630 image (host fixed — C1) |
| 15. Mobile | ✅ responsive, LH 100 |
| 16. Core Web Vitals | ✅ Lighthouse-simulated: LCP 0.9–1.7 s, CLS 0–0.003 (all pages ≤2.5 s / ≤0.1 thresholds) |
| 17. JS rendering | ✅ static prerendered HTML; framework JS deferred post-paint (custom build step) |
| 18. Broken links | ✅ all internal links return 200 (checked programmatically) |
| 19. Redirects | ✅ single-hop 308s, no chains, canonicals agree (after C1 fix) |
| 20. Duplicate content | ✅ no duplicates; query params (`/booking?packageId=gold`) canonicalise to clean URL |
| 21. Thin content | ⚠️ booking/contact are form pages but carry real copy + FAQs; blog (H1) addresses the authority gap |
| 22. Missing metadata | ✅ none (all 11 pages complete) |
| 23. Image optimisation | ✅ next/image → AVIF/WebP, responsive `srcset`, lazy below-fold, explicit dimensions, priority on LCP hero |
| 24. Accessibility | ✅ LH 100 |
| 25. Security/HTTPS | ✅ HSTS preload, CSP, secure headers on every response |

---

## Implemented changes (this engagement)

| Change | Files | Batch |
|--------|-------|-------|
| `SITE_URL` → `https://www.ddcookers.com` (fixes canonicals, OG, sitemap, JSON-LD, robots sitemap line) | `src/lib/seo.ts` | A |
| Schema `geo` aligned to real Maps coordinates | `src/lib/seo.ts` | A |
| `areaServed` + visible areas copy: + Marthandam, Thuckalay, Colachel | `src/lib/seo.ts`, `src/components/AreasWeServe.tsx` | A |
| Titles geo-optimised (services ×4, menu, gallery) — all ≤60 chars | 6 page files | A |
| Home H1 leads with primary keyword | `src/app/(site)/page.tsx` | A |
| Blog architecture (`/blog`, `/blog/[slug]`), Article + Breadcrumb schema, sitemap + footer links | new routes, `sitemap.ts` | B |
| Initial articles (see `04-roadmap.md` content calendar) | `src/lib/blog-data.mjs` + routes | B |

## Open items requiring the owner

1. Google Search Console verification (C3) — instructions in `04-roadmap.md`.
2. GA4 property + tags (H6) — instructions in `04-roadmap.md`.
3. Google Business Profile: category → Caterer; fix hours; verify postal code 629701 vs 629702 (H4).
4. Real photography to replace Unsplash stock (M3).
5. Real Facebook/YouTube URLs for footer (M4).
6. Confirm postal code for NAP consistency.
