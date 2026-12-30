# DD Cookers — 90-Day SEO Roadmap & Owner Setup Guide

**Date:** 28 December 2026
**Site:** https://www.ddcookers.com (16 pages: 11 service + /blog + 4 guides)

> **Honesty note:** Nothing in this document has been submitted, verified, or set up on your behalf. Google Search Console, GA4, and Google Business Profile changes require **your** Google accounts. Instructions below are what to do — they have not been done.

---

## Part 1 — Owner setup (do these first; everything else reports into them)

### 1.1 Google Search Console (GSC) — highest priority

Without GSC you cannot see which queries bring visitors, whether pages are indexed, or if Google reports problems.

**Steps (≈15 minutes, free):**
1. Go to https://search.google.com/search-console → sign in with a Google account.
2. **Add property** → choose **URL prefix** → enter `https://www.ddcookers.com/` (must be the www address).
3. Verification method: **HTML tag** — copy the `content="..."` value of the meta tag Google gives you.
4. Send that code to the developer (or add it yourself): it goes in the site metadata as a `google-site-verification` meta tag. *(This is the one missing item the site has a TODO for.)*
5. After verification, in the left menu open **Sitemaps** → enter `sitemap.xml` → Submit. The sitemap is live at `https://www.ddcookers.com/sitemap.xml` with all 16 URLs.
6. Leave **Settings → Google Index → Remove URLs** alone; nothing needs deindexing.

**Then check weekly:** Performance (queries + pages), Coverage/Indexing (any "Discovered - not indexed" or crawl errors), Core Web Vitals.

### 1.2 Google Analytics 4 (GA4)

1. Go to https://analytics.google.com → **Admin → Create Property** (business details: Catering, India, Kanyakumari).
2. Create a **Web data stream** for `https://www.ddcookers.com` → copy the **Measurement ID** (`G-XXXXXXX`).
3. Send the Measurement ID to be added to the site (gtag). Until then, no analytics data is collected — traffic numbers in GSC (impressions/clicks) still work without GA4.
4. Recommended conversions to mark later: WhatsApp click, phone `tel:` click, booking form submit (all currently open `wa.me` — trackable as events).

### 1.3 Google Business Profile (GBP) — biggest local lever

A listing for "DD Cookers" already exists on Google Maps. **Claim/verify it** (Google → your business → Claim this business), then fix:

| Field | Current listing | Change to |
|---|---|---|
| **Primary category** | Restaurant | **Caterer** (add "Wedding caterer" as secondary if offered) |
| **Opening hours** | "Open 24 hours" | **09:00 – 22:00, Mon–Sun** (matches the site) |
| **Postal code** | 629701 (per Maps) | **629702 — confirm which is correct first** (site + schema use 629702; NAP must match everywhere) |
| **Phone** | verify | +91 85084 04151 (must match site) |
| **Website** | verify | https://www.ddcookers.com |
| **Services** | sparse | Add: Wedding Catering, Traditional Cooking, Live Food Stalls, Corporate Catering, Birthday Catering |
| **Service areas** | — | Kanyakumari, Nagercoil, Marthandam, Thuckalay, Colachel, Kovalam |
| **Photos** | few | Upload real event photos weekly (replaces reliance on stock imagery) |

**Reviews:** ask genuine customers to review (QR card at events, WhatsApp follow-up). Never buy or gate reviews. Competitors show 30–250 reviews — this is the #1 local-pack factor and only the owner can build it.

### 1.4 Other owner items (from audit)

- **Owner decision (29 Dec 2026): catering only — no restaurant.** Therefore: do **not** target "South Indian restaurant" keywords (dishonest for a catering business), and the GBP primary category must be **Caterer** (not Restaurant). "Homemade food" is used only to describe cooking *style* (already true: "home-style taste", homemade pickles).
- **Real photography** to replace Unsplash stock (gallery, about, services) — biggest trust upgrade available.
- **Real Facebook/YouTube URLs** for the footer (YouTube currently links to youtube.com — placeholder to remove then).
- **Confirm the postal code** (629701 vs 629702) so site, schema, GBP, and directories all agree.

---

## Part 2 — What has already been implemented (this engagement)

| Batch | Delivered | Commit |
|---|---|---|
| A | Canonical/OG/sitemap/schema host → www; geo coordinates aligned; district towns (Marthandam, Thuckalay, Colachel) in copy + `areaServed`; geo-optimised titles; keyword-led H1 | `a5c6a0c` |
| B | `/blog` + 4 articles (Article + Breadcrumb schema), sitemap + footer links | `8817202` |
| C | Contextual money-page → blog links; FAQPage schema on booking | `8d65e6a` |

Deliverables: `01-audit.md`, `02-keyword-research.md`, `03-competitor-analysis.md`, this roadmap, `05-validation-report.md`.

---

## Part 3 — 90-day plan

### Days 1–30 — Measurement + local foundation
| Task | Owner | Done when |
|---|---|---|
| GSC verified + sitemap submitted | Developer (needs your code) | GSC shows "Success" for sitemap |
| GA4 property + Measurement ID added | Developer (needs your ID) | Realtime shows your visit |
| GBP: category → Caterer, hours, services, service areas, photos | You | Listing matches site NAP |
| First 5–10 genuine reviews collected | You | ≥10 reviews with replies |
| Fix postal code everywhere if 629701 is wrong | You + developer | Identical in GBP, site, schema |
| Monitor GSC: which of the 16 pages get impressions | Weekly | Baseline recorded |

**Success metric (realistic):** all 16 URLs **Indexed** in GSC; zero crawl errors.

### Days 31–60 — Content + on-site authority
| Task | Owner | Done when |
|---|---|---|
| Publish 2 more articles from the calendar (§Part 4) | Developer, you approve topics | 6 articles live |
| Replace 10+ stock photos with real event photos | You | Gallery shows real events |
| GBP: add 5+ real event photos + a post | You | Profile looks active |
| Internal link new articles from relevant pages | Developer | Links live |
| Review GSC queries → tune titles/descriptions for pages with impressions but low CTR | Developer | CTR improved on target queries |

**Success metric:** impressions growing week-over-week on long-tail queries (district towns, "live dosa counter", "banana leaf catering").

### Days 61–90 — Compounding + conversion
| Task | Owner | Done when |
|---|---|---|
| Publish 2 more articles | Developer, you approve | 8 articles live |
| Consistent NAP in 5–8 local directories (Justdial, Sulekha, IndiaMART, Facebook page, YouTube if real) — **manual, no bulk submitters, no paid link schemes** | You | Listings live, identical NAP |
| Video: even one real cooking/event clip on YouTube, linked in GBP | You | Video live |
| Review which service pages rank → strengthen the weakest with visible FAQ answers (schema mirrors them only) | Developer | FAQs live |
| Re-run full validation (report in `05-validation-report.md`) | Developer | All 16×100 + all checks pass |

**Success metric:** page-1 presence for at least 2–3 long-tail terms (e.g. "caterers in Marthandam", "live dosa counter wedding Kanyakumari") and steady branded search ("DD Cookers") growth. **No ranking position is guaranteed** — new domain, competitive local market.

---

## Part 4 — Content calendar (remaining articles)

Already published: how-to-choose-a-caterer, South Indian menu ideas, banana leaf meal, live food counters.

| # | Article (informational keyword) | Target page links | Publish by |
|---|---|---|---|
| A5 | Wedding catering budget in Tamil Nadu: what affects the price | /packages, /menu | Day 45 |
| A6 | Catering for 500 wedding guests: staffing, counters, timing | /services, /booking | Day 60 |
| A7 | Traditional Kanyakumari food specialties for weddings | /menu, /services/cooking | Day 75 |
| A8 | Wedding buffet vs banana leaf service: which to choose | /services/catering | Day 85 |

Rules for every article (already followed): plain English, one topic each, only real services/prices/dishes, internal links to money pages, no invented facts, no word "quote", title ≤60 chars with `| DD Cookers`, description 120–155 chars.

---

## Part 5 — Do-not-do list (agreed policy)

- ❌ Guaranteed #1 rankings — impossible to promise; anyone who does is lying.
- ❌ Fake reviews, fake awards, invented years/counts/testimonials.
- ❌ Keyword stuffing, doorway pages, exact-match link farms, PBNs, paid backlinks.
- ❌ Claiming GSC/GA4/GBP submissions that haven't happened.
- ✅ Google Search Essentials only: helpful original content, solid technical health, genuine local presence.

---

## Part 6 — Key metrics to watch (once GSC is live)

| Metric | Where | 90-day realistic target* |
|---|---|---|
| Indexed pages | GSC → Coverage | 16/16 |
| Clicks from search | GSC → Performance | Steady upward trend |
| Impressions (long-tail) | GSC → Queries | Growing weekly |
| Queries with position ≤20 | GSC → Performance filter | 10+ queries |
| Core Web Vitals | GSC → CWV | All green (field data) |
| GBP views + actions | GBP Insights | Growing after category fix |
| Reviews | GBP | 15+ genuine reviews |

\* Targets are goals, not guarantees. Domain is ~1 week old; head terms typically take 4–9 months of consistent work.
