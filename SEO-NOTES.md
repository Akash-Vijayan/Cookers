# DD Cookers — SEO Analysis Notes

> Prepared as a handover document for SEO improvement work.
> **How this was verified:** all 11 live pages were crawled on the local production server (`next start`, the same build that scores 100/100/100/100 in Lighthouse), every `<head>` tag and JSON-LD block was extracted programmatically, `robots.txt`/`sitemap.xml` were fetched, DNS was checked against Google's public DNS, and the source files were reviewed.
> **Date:** 15 Dec 2026

---

## 1. Site snapshot (what exists today)

| # | URL | Rendered `<title>` | Len | Meta description len | H1 | Words | JSON-LD |
|---|-----|--------------------|-----|----------------------|----|-------|---------|
| 1 | `/` | Best Catering Service & Wedding Caterer in Tirunelveli \| DD Cookers | 67 | 143 | "Serving Smiles & Delicious Feasts For Your Special Days." | 707 | CateringService, WebSite |
| 2 | `/menu` | Catering Menu & Food Items \| DD Cookers Tirunelveli \| **DD Cookers** | 64 | 132 | "Our catering menu" | 1413 | CateringService, Menu |
| 3 | `/gallery` | Our Past Events & Photo Gallery \| DD Cookers Catering Tirunelveli \| **DD Cookers** | 78 | **166** | "Events in frame" | 248 | CateringService |
| 4 | `/about` | About Us \| DD Cookers Catering Services Tirunelveli \| **DD Cookers** | 64 | 124 | "About DD Cookers" | 372 | CateringService |
| 5 | `/booking` | Online Event Booking & Catering Calculator \| DD Cookers Tirunelveli \| **DD Cookers** | **80** | 159 | "Plan Your Event Catering" | **118** | CateringService |
| 6 | `/contact` | Contact Us & Location \| DD Cookers Catering Kovalam \| **DD Cookers** | 64 | 148 | "Contact DD Cookers" | 324 | CateringService, FAQPage, LocalBusiness |
| 7 | `/packages` | Catering Packages & Per-Plate Pricing \| DD Cookers Tirunelveli \| **DD Cookers** | 75 | 140 | "Catering packages" | 277 | CateringService |
| 8 | `/services` | Catering & Cooking Services \| DD Cookers Tirunelveli \| **DD Cookers** | 65 | 127 | "Catering services" | 244 | CateringService |
| 9 | `/services/catering` | Complete Catering Service \| DD Cookers Tirunelveli \| **DD Cookers** | 63 | 150 | "Catering Services" | **164** | CateringService, Service, BreadcrumbList |
| 10 | `/services/cooking` | Bulk Cooking & Master Chef Services \| DD Cookers Tirunelveli \| **DD Cookers** | 73 | 123 | "Cooking Services" | **194** | CateringService, Service, BreadcrumbList |
| 11 | `/services/stall` | Live Food Stalls \| DD Cookers Tirunelveli \| **DD Cookers** | 54 | 138 | "Live Stalls" | **195** | CateringService, Service, BreadcrumbList |

**What is already good (do not break):**
- Canonical tag present and correct on **all 11 pages**.
- `robots.txt` correct (`Allow: /`, disallow `/admin/` + `/api/`, sitemap declared). `/api/*` returns 401, admin UI disabled (`ADMIN_UI_ENABLED = false`).
- `sitemap.xml` lists exactly the 11 public URLs, no orphans, no noindex pages in it.
- `meta robots` = `index, follow` plus `googlebot max-image-preview:large, max-snippet:-1` (good for image rich results).
- **Image alt text: 0 missing/empty across all 11 pages (158 images)** — alts are descriptive (e.g. "Aatukaal Biryani (Seeraga Samba)", "Grand Ballroom Wedding Floral Buffet Setup").
- Structured data present: `CateringService` (LocalBusiness subtype) on every page, `WebSite` on home, `Menu` on menu, `FAQPage` + `LocalBusiness` on contact, `Service` + `BreadcrumbList` on the 3 service detail pages. All blocks parse cleanly (0 JSON errors).
- Internal linking solid: 10–14 internal links per page (nav + footer).
- `<html lang="en">`, viewport, `manifest.webmanifest`, favicon, apple-touch-icon, HSTS + `X-Content-Type-Options: nosniff`.
- Trailing slash → 308 to clean URL (canonicalization OK), unknown URL → proper 404 status.
- Plain-English copy that still carries the target keywords in titles/descriptions/headings.

---

## 2. P0 — Blockers (fix first)

### 2.1 🔴 The domain does not exist in DNS
`ddcookers.com` returns **NXDOMAIN** (checked via `dns.google` and local resolver): neither `ddcookers.com` nor `www.ddcookers.com` nor `ddcookers.in` resolves. Yet **everything** points at it:
- `SITE_URL` in `src/lib/seo.ts`
- hard-coded canonicals in all 11 page files
- `src/app/robots.ts`, `src/app/sitemap.ts`
- JSON-LD `@id` / `url` fields
- `info@ddcookers.com` contact email, `manifest` start_url, OG/Twitter URLs

**Nothing can be indexed or ranked until the domain is registered, DNS is pointed at the host, and the site is deployed over HTTPS.** First decision needed from the client:
- (a) buy `ddcookers.com` (or `.in` / `.co.in`) and deploy, **or**
- (b) if the final domain will be different, change `SITE_URL` **once** in `src/lib/seo.ts` and replace the hard-coded `https://ddcookers.com/...` canonicals in the 11 `src/app/(site)/**/page.tsx` files with the `absoluteUrl()` helper so this never has to be done again.

### 2.2 🔴 `og:url` and `og:title` are wrong on 10 of 11 pages
Only `src/app/(site)/page.tsx` defines `openGraph`. Every other page inherits the layout-level object, so **all subpages share the home page's social tags**:
- `og:url` = `https://ddcookers.com` on every page (should be the page URL)
- `og:title` = "DD Cookers | Best Catering Service & Wedding Caterer in Tirunelveli" on every page
- `twitter:title` / `twitter:description` likewise = home's

Sharing `/packages` on WhatsApp/Twitter/Facebook shows the wrong title and links to the home page.
**Fix:** add a helper in `src/lib/seo.ts`, e.g. `pageMeta({ title, description, path, image? })`, returning complete `title/description/alternates.canonical/openGraph/twitter` objects, and use it in every page. (Next replaces the whole `openGraph` object when a page defines it — don't set only one field.)

### 2.3 🔴 Home `og:image` is a hot-linked Unsplash stock photo
`og:image` = `https://images.unsplash.com/photo-1555244162-803834f70033?...` — an external image the business does not own; it can break/be rate-limited, it isn't branded, and every subpage currently falls back to `/images/hero-bg.jpg`.
**Fix:** create one branded **1200×630** share image (logo + hero + tagline + phone) in `public/images/`, use it as the site-wide default `og:image` (declare real `width`/`height`/`alt`), and optionally per-page variants later. Verify `og:image:width/height` matches the actual file (today it claims 1200×630 while pointing at other images).

### 2.4 🔴 Title duplication: `| DD Cookers ... | DD Cookers`
`src/app/layout.tsx` defines `title: { template: "%s | DD Cookers" }` **and** 10 page titles already end with `| DD Cookers ...`. Result, e.g.:
- `/menu` → `Catering Menu & Food Items | DD Cookers Tirunelveli | DD Cookers`
- `/booking` → 80 chars (Google cuts ~at 60)

**Fix:** strip the trailing `| DD Cookers…` from each page's `title` string (keep the location/keyword part); the template appends the brand once. Also shorten long titles (see table in §3).

### 2.5 🔴 `/admin/login` is indexable with the wrong title
`curl /admin/login` → `<meta name="robots" content="index, follow"/>` and `<title>DD Cookers | Best Catering Service & Wedding Caterer in Tirunelveli</title>` (it has **no** `metadata` export, so it inherits the home defaults). `robots.txt` disallows `/admin/`, which actually *prevents Google from seeing* any noindex we add — the standard pattern is: **keep the URL crawlable and add `robots: { index: false }`**, or leave the robots.txt block and accept it may still surface as a bare URL.
**Fix:** add `export const metadata` to `src/app/(admin)/admin/login/page.tsx` with `robots: { index: false, follow: false }` and a plain title ("Admin Login | DD Cookers"), and remove `/admin/` from the `robots.txt` disallow list so the noindex is honored (keep `/api/` disallowed).

---

## 3. P1 — Titles, descriptions, H1s (per-page rewrite list)

Target: **title ≤ 60 chars** (including `| DD Cookers`), **description 120–155 chars** with a call to action, one H1 per page containing the page's main keyword + location.

| Page | Issue | Suggested title (≤60 incl. brand) | H1 suggestion |
|------|-------|-----------------------------------|---------------|
| `/` | Title 67; H1 is a slogan with no keyword | `Wedding Caterers in Tirunelveli \| DD Cookers` | Keep slogan as a visual line but make the H1 keyword-bearing, e.g. "Wedding Catering & Live Food Counters in Tirunelveli" (plain English) |
| `/menu` | Double brand (64) | `Catering Menu & Food Prices \| DD Cookers` | "Our catering menu" → "DD Cookers catering menu & per-plate prices" |
| `/gallery` | Double brand, 78 chars, desc 166 | `Event Photo Gallery \| DD Cookers Tirunelveli` | "Events in frame" → "Photos from real weddings & events we catered" |
| `/about` | Double brand (64) | `About DD Cookers — Caterers since 2010` | OK |
| `/booking` | Double brand, 80 chars, only 118 words | `Online Catering Quote Calculator \| DD Cookers` | OK ("Plan Your Event Catering") |
| `/contact` | Double brand (64) | `Contact & Location \| DD Cookers Kovalam` | OK |
| `/packages` | Double brand, 75 chars | `Catering Packages & Per-Plate Prices \| DD Cookers` | "Catering packages" → "Wedding catering packages & per-plate prices" |
| `/services` | Double brand (65) | `Catering & Cooking Services \| DD Cookers` | OK |
| `/services/catering` | Double brand (63) | `Complete Wedding Catering Service \| DD Cookers` | Add location: "Complete catering service in Tirunelveli" |
| `/services/cooking` | Double brand, 73 chars | `Bulk Cooking & Master Chef Services \| DD Cookers` | Add location |
| `/services/stall` | Double brand (54) | `Live Food Stalls & Counters \| DD Cookers` | "Live Stalls" → "Live food stalls & cooking counters" |

Meta description notes: `/gallery` is 166 chars (trim). All others are within range but most lack a CTA — add "Call/WhatsApp 918508404151" or "Get a free quote" style endings where natural (keep plain English).

---

## 4. P1 — Structured data gaps

**Present (good):** `CateringService` (with address, geo, opening hours, areaServed, offer catalog) site-wide; `WebSite`; `Menu` on `/menu`; `FAQPage` + `LocalBusiness` on `/contact`; `Service` + `BreadcrumbList` on the 3 service pages.

**Gaps & fixes:**
1. **`sameAs` has placeholder URLs** in `src/app/layout.tsx`: `"https://www.facebook.com/"` and `"https://www.youtube.com/"` are bare homepages. Remove them until real profile URLs exist (the Instagram one looks real). Invalid `sameAs` hurts entity trust.
2. **`BreadcrumbList` only on service pages.** Add it to `/menu`, `/packages`, `/gallery`, `/about`, `/contact` (or move breadcrumb JSON-LD into a shared component) so rich results can show breadcrumbs everywhere.
3. **FAQPage only on `/contact`.** The FAQ content there is good — consider a second FAQ block on `/packages` (price questions) and `/services` (service questions). Only mark up questions that are **visible on the page** (Google requirement).
4. **No reviews markup** — do **not** add `AggregateRating`/`Review` unless they are real, collected reviews (policy violation otherwise). When real Google reviews exist, add them.
5. Consider adding `AboutPage`/`Organization` alongside on `/about`, and `hasMenuSection` price `offers` already exist — verify `Menu` schema passes the [Rich Results Test](https://search.google.com/test/rich-results) after changes.
6. Verify `geo` coordinates (8.0627, 77.5556 ≈ Kovalam) and the address against Google Maps — LocalBusiness rich results depend on it.

---

## 5. P1 — Content & on-page

**Thin pages (word counts):** `/booking` 118, `/services/catering` 164, `/services/cooking` 194, `/services/stall` 195, `/services` 244, `/gallery` 248. These are the money pages — expand each to **300–600+ words** of plain-English, genuinely useful copy:
- what's included, how the process works, who it suits, indicative prices, areas served, and a small FAQ.
- Keep the wording simple (client requirement) and keep prices/place names/keywords.

**Heading structure:** `/services/*` have only 1 `<h2>`, `/gallery` only 1. Add keyword-bearing H2 sections, e.g. "What's included", "How we serve your event", "Areas we serve", "FAQ".

**Internal links:** nav/footer give ~10 links/page, but add **contextual in-body links** with descriptive anchors (e.g. from `/services/catering` → `/menu`, `/packages`; from `/packages` → `/booking`), plus "Areas we serve" text mentioning Tirunelveli, Nagercoil, Kovalam, Kanyakumari (the `areaServed` list in `src/lib/seo.ts` should be visible as text too, not only schema).

**Hreflang / language:** site is `lang="en"`; the Tamil quote block should carry `lang="ta"` on its element (a11y + signals). No hreflang needed while there's only one language.

**No blog / no fresh content** — biggest long-term ranking lever: articles like "Wedding catering in Tirunelveli — per-plate prices", "House warming catering menu ideas", "How many servers for a 500-guest wedding". Also enables GSC impressions data.

**404 page** uses Next's default ("404: This page could not be found.") — add `src/app/not-found.tsx` with the brand, a link home, and the top service links (good for UX and keeps link equity).

---

## 6. P0/P1 — Off-site & local SEO (mostly outside the codebase)

1. **Google Search Console + GA4 are not installed** (no `gtag`/verification meta anywhere). Without GSC you cannot see queries, indexing errors, or measure any of this work. Add: verification meta in `src/app/layout.tsx` metadata (or a verification file in `public/`), then submit `sitemap.xml`.
2. **Google Business Profile** — claim/verify, primary category "Caterer"/"Wedding caterer", NAP **exactly** matching the site schema: *6/20, Chukkuparai Therivilai, Yezhusattupathu, Kanyakumari, Tamil Nadu 629702*, hours Mon–Sun 09:00–22:00, phone +91 85084 04151, real photos, regular posts. This is the single biggest local ranking factor for a catering business.
3. **Reviews:** systematize genuine Google reviews (review link/QR after each event) and reply to every review.
4. **Citations / NAP consistency:** same name-address-phone on Justdial, Sulekha, IndiaMart, Facebook, Instagram, wedding directories. Fix `sameAs` placeholders (see §4.1).
5. **⚠️ Geo/keyword mismatch — client decision needed:** the registered address (PIN **629701**, Kovalam/Agastheeswaram) is in **Kanyakumari district**, while the site's primary keywords are "**Caterers in Tirunelveli**" (Tirunelveli city is ~40 km away). `areaServed` lists both. Decide the primary target:
   - If most events are in Tirunelveli → keep Tirunelveli but add Nagercoil/Kanyakumari/Kovalam keywords and confirm the GBP location is correct.
   - If most are local → make Kovalam/Nagercoil/Kanyakumari the primary keywords; ranking for "Tirunelveli" from a Kanyakumari-district address is harder and may mismatch GBP.
   Keep both geographies in content either way; just pick one to lead titles/H1s.

---

## 7. Prioritized action list (for the implementer)

**P0 — cannot rank without these**
1. Register/point the real domain, deploy over HTTPS; centralize the base URL (`src/lib/seo.ts` `SITE_URL`) and replace hard-coded canonicals with `absoluteUrl()` (11 page files + `src/app/robots.ts` + `src/app/sitemap.ts`).
2. Fix per-page `og:url`/`og:title`/`twitter:*` via a shared `pageMeta()` helper (§2.2).
3. Replace the Unsplash `og:image` with a branded 1200×630 local image (§2.3).
4. Remove the duplicated `| DD Cookers` from page titles + shorten >60-char titles (§2.4, table §3).
5. `noindex` `/admin/login` + give it its own title; reconcile with `robots.txt` (§2.5).
6. Install Google Search Console + GA4 and submit the sitemap (§6.1).

**P1 — ranking quality**
7. Rewrite meta descriptions (gallery >160) + add CTAs (§3).
8. Keyword-bearing H1s on `/`, `/gallery`, `/services/*` (§3).
9. Expand thin pages to 300–600 words + add H2 sections (§5).
10. Add `BreadcrumbList` to remaining pages; remove placeholder `sameAs`; add FAQ blocks where visible content exists (§4).
11. Add contextual internal links + visible "Areas we serve" copy (§5).
12. Branded `not-found.tsx` (§5).
13. Google Business Profile + citations + review system (§6).

**P2 — ongoing**
14. Blog/FAQ content on prices and occasions; real review markup once reviews are collected; per-page OG images; `lang="ta"` on the Tamil block.

---

## 8. Constraints for whoever implements this

- **Keep all 11 pages at Lighthouse 100/100/100/100.** Verify with `npx tsc --noEmit`, `npx eslint`, `npm run build` (**never bare `next build`** — it skips `scripts/defer-scripts.mjs` and regresses LCP/fonts), then a Lighthouse CLI sweep. Metadata/head changes are cheap, but new above-the-fold content or images are not.
- **Plain, easy English copy.** Keep prices, place names, brand, Tamil/cultural terms and SEO keywords. When editing text only, don't change code structure/`className`/`hrefs`.
- Phone/WhatsApp everywhere: **918508404151** (`+91 85084 04151`, `tel:+918508404151`) — still temporary while the client tests.
- Keep brass/carmine brand, `ADMIN_UI_ENABLED = false`, guest-only booking, no customer registration.
- Do **not** fabricate reviews/ratings in schema.
- Don't break `scripts/defer-scripts.mjs` (font subsetting + preload logic) or the menu LCP eager/fetchPriority handling in `src/app/(site)/menu/MenuClient.tsx`.
- Don't commit/push until the client approves.

## 9. Open questions for the client

1. Is `ddcookers.com` (or another domain) actually purchased? What is the final live URL?
2. Primary target city: **Tirunelveli** or **Kovalam/Nagercoil/Kanyakumari** (address is Kanyakumari district)? (§6.5)
3. Real social profile URLs for Facebook/YouTube (or remove them from schema)?
4. Can we get a branded 1200×630 share image and real event photos for OG?
5. Is Google Search Console / GA4 / Google Business Profile already set up (by them or a previous agency)?
