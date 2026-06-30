# Superior Logistics — Architecture & Sitemap

**Positioning:** an independent matching/comparison platform that connects Australian
ecommerce & SMB shippers with vetted 3PL / fulfilment / warehousing / freight partners.
A class-35 *comparison/referral* service — **not** a carrier. This is what keeps you
structurally distinct from the heavy-haulage operator on the `.au`.

The whole site is **data-driven** from `lib/services.ts` × `lib/cities.ts`. Add a city
or a service to those files and the pages generate themselves.

---

## Route tree (Next.js 14 App Router)

```
app/
  layout.tsx                      Footer w/ independenceDisclaimer on EVERY page
  page.tsx                        Home — value prop + matching CTA
  get-quote/page.tsx              'use client' — the matching form (enquiry capture)

  services/
    page.tsx                      Index of the 5 pillars
    [service]/page.tsx            5 pillar pages   (generateStaticParams from serviceSlugs)

  locations/
    page.tsx                      Index of the 5 metros
    [city]/
      page.tsx                    5 city hubs      (precincts render here as sections)
      [service]/page.tsx          25 intersection pages  ← the SEO core

  guides/
    page.tsx
    [slug]/page.tsx               Decision content (see below)

  about/page.tsx                  States the independent-comparison model (legitimacy)
  privacy/page.tsx
  terms/page.tsx
```

### Page math (launch surface)
- 5 service pillars
- 5 city hubs
- **25 city × service intersections** ← highest-intent, e.g. `/locations/melbourne/3pl-fulfilment`
- ~4–6 guides
- = **~40 indexable, genuinely distinct pages** at launch, all from two data files.

Precincts (5 per metro) live as **content sections + schema inside the city pages** to
start — not their own pages. Promote one to its own page only if it earns traffic.
This avoids the thin-content trap.

---

## The matrix mechanism

Every dynamic route uses `generateStaticParams` so the whole thing is static (fast,
cheap on Vercel, great for SEO):

```ts
// app/locations/[city]/[service]/page.tsx
import { citySlugs } from "@/lib/cities";
import { serviceSlugs } from "@/lib/services";

export function generateStaticParams() {
  return citySlugs.flatMap((city) =>
    serviceSlugs.map((service) => ({ city, service }))
  );
}
```

Page content for an intersection = `getCity(city)` + `getService(service)` +
`getRegionPartner(city)`. Title pattern: **"{Service.name} in {City.name} — Compare
Vetted Partners | Superior Logistics"**. H1 mirrors it. Body pulls
`service.whatToLookFor` + `city.precincts`. CTA = tracked number (if partner live) or
the matching form (if `seeking`).

---

## Guides (intent capture before they're ready to enquire)
1. How to choose a 3PL partner in Australia
2. 3PL pricing explained — what you actually pay (storage, pick-pack, inbound)
3. 3PL vs in-house fulfilment — when to switch
4. Fulfilment cost calculator / benchmark by order volume
5. Warehousing: pallet vs contract vs self-storage

These target top-of-funnel generic queries and feed the matching form. **Generic intent
only — never the operator's brand terms.**

---

## SEO & schema
- `Organization` schema on layout (name, url, the comparison-service description).
- `Service` + `areaServed` schema on intersection pages (areaServed = city + precincts).
- `FAQPage` schema on guides.
- One canonical per page; intersection pages canonical to themselves.
- `sitemap.ts` generated from the same slugs; `robots.ts` allow-all + sitemap ref.

---

## The legitimacy layer (bake in from day one — this is your auDRP shield)
- Footer on **every** page renders `site.independenceDisclaimer`.
- `/about` states plainly: independent comparison & referral service, not a carrier,
  not affiliated with any logistics company.
- Distinct brand identity — your own logo/palette/voice. Nothing echoing the `.au` site.
- Ship with real content and a working matching service, and **record the launch date**
  (commit history + a dated "launched" note). Dated bona fide use = legitimate interest.
- Paid/organic targeting on generic terms only; never bid on or optimise for
  "superior logistics" branded traffic.

---

## Build order (tuned to your stack)
1. `npx create-next-app@latest` (App Router, TS, Tailwind). **Create `.gitignore`
   before the first `git add`** — node_modules out from the start (the justblinds gotcha).
2. Drop in `lib/site.ts`, `services.ts`, `cities.ts`, `regionPartners.ts` (these files).
3. `layout.tsx` + footer (disclaimer) → home → `/about`.
4. Dynamic routes: service pillars, city hubs, then the 25 intersections.
5. `get-quote` matching form — remember **`'use client'`** (it has event handlers).
   Formspree as the backend, your standard.
6. Guides + schema + sitemap.
7. Provision 5 CallRail/landline tracked numbers → fill `regionPartners`.
8. Deploy: push to `denislobo23/superiorlogistics` → Vercel. If any copy is written
   from PowerShell, use `[System.IO.File]::WriteAllText` with no-BOM UTF-8 to avoid the
   Vercel build failure.
9. Partner outreach per metro (50-free-leads structure, shared outcome ledger).

---

## Files in this drop
- `lib/site.ts` — brand, positioning, disclaimer
- `lib/services.ts` — 5 service pillars (the matrix's service axis)
- `lib/cities.ts` — 5 metros + real precincts (the city axis)
- `lib/regionPartners.ts` — per-metro tracked numbers + partner status

Next, if you want: the homepage + intersection page templates, the matching form, and
the schema/sitemap generators.
