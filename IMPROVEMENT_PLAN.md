# Daje Medfield — Website Improvement Plan (2026 build target)

**Audience:** the developer maintaining this site (you).
**Posture:** brutally honest, owner-first. Performance, aesthetics, UX in that order — but never at the expense of the food.
**Working assumption:** the developer maintains the site; the owners (Ricardo & Chiara) text changes over time.

---

## 0. North Star

The site exists to:

1. Make Medfield (and MetroWest) understand what Daje is in **under 5 seconds**.
2. Make customers **crave** the food.
3. Make **pre-orders** the default for anything bigger than a single bomboloni.
4. Make Ricardo and Chiara's kitchen calmer, not busier.
5. Stay editable in **one file** (`src/lib/daje-data.ts`) so the developer is not a bottleneck.

Every line of code, every photo, every animation must be defensible against the question: *"Does this serve at least one of the five above?"* If no, cut it.

---

## 1. Photo Hygiene (this week — non-negotiable)

The biggest single risk to brand trust today is **mis-mapped product photos**. Fix before anything else.

### 1.1 Move the high-resolution originals into `/public/photos/`

The folder `daje photos/` (root) contains the 1–4 MB originals. The folder `public/photos/` contains 20–25 KB Instagram-resized thumbnails. We are shipping the worst version of every photo we own.

Create new, properly named, properly sized assets:

| New filename (in `public/photos/`) | Source (from `daje photos/`) | Crop / role |
|---|---|---|
| `p-hero-rossa.jpg` | `img_0263_…jpg` (stack of focaccias at the bakery) **or** `img_0281_…jpg` (rossa close-up) | Editorial hero, single image, no border |
| `p-antipasto-board.jpg` | `img_0079_…jpeg` | Antipasto board hero, special-orders tile, party section |
| `p-rosemary-focaccia.jpg` | `img_0286_…jpg` | Rosemary focaccia close-up |
| `p-olive-focaccia.jpg` | `img_0288_…jpg` | Green olive focaccia |
| `p-garlic-focaccia.jpg` | `img_0293_…jpg` | Roasted garlic focaccia |
| `p-margherita.jpg` | `img_0299_…jpg` | Margherita close-up |
| `p-bomboloni-dusted.jpg` | `img_0320_…jpg` | Bomboloni with powdered sugar — instant appetite appeal |
| `p-oregano-focaccia.jpg` | `img_0573_…jpg` | Oregano & chili focaccia |
| `p-caramelized-onion.jpg` | `img_0600_…jpg` | Caramelized onion focaccia |
| `p-three-cheese.jpg` | `img_0604_…jpg` | Three-cheese focaccia |
| `p-escarole-focaccia.jpg` | `img_0716_…jpg` | Escarole focaccia |
| `p-spinach-focaccia.jpg` | `img_0766_…jpg` | Spinach focaccia |
| `p-broccoli-focaccia.jpg` | `img_0769_…jpg` | Broccoli focaccia |
| `p-pizza-rossa.jpg` | `img_0775_…jpg` | Pizza alla Romana close-up |
| `p-bread-loaves.jpg` | `img_3765_…jpg` | Stunning rustic bread loaves — Rustico Pane |
| `p-baguettes.jpg` | `img_4013_…jpg` | Baguettes in the bakery basket |
| `p-bomboloni-filled.jpg` | `Riccardo_Passini_form_files_img_0204_…png` | Bomboloni filled to order (pistachio cream, crema, nutella) |

### 1.2 Image processing checklist

For each new asset:

- Resize to **max 1600 px on the long edge** (2× for retina = 800 px display).
- Export as **AVIF + WebP + JPG fallback** (or rely on `next/image` to do this and just provide the JPG).
- **Strip EXIF.** Some have GPS metadata.
- Aim for **< 150 KB per image after compression** (most current shipping files are 20 KB *or* 1 MB — both wrong).
- Always set explicit `width` and `height` to avoid CLS.
- Always provide a real, specific `alt` (not "" and not "Daje focaccia").

### 1.3 Fix the misassigned images in `daje-data.ts`

```ts
// BEFORE — antipasto board uses a focaccia panino photo (off-brand)
{
  id: "antipasto-board",
  // ...
  image: IMG_FOCACCIA_PANINO,
  imageAlt: "Daje antipasto board with cold cuts...",
}

// AFTER
const IMG_ANTIPASTO  = "/photos/p-antipasto-board.jpg";
const IMG_BREAD_LOAVES = "/photos/p-bread-loaves.jpg";
const IMG_BOMBOLONI_HERO = "/photos/p-bomboloni-dusted.jpg";
// ...etc.

{
  id: "antipasto-board",
  // ...
  image: IMG_ANTIPASTO,
  imageAlt: "Antipasto board with imported cold cuts, marinated vegetables, Italian cheeses, olives, and two focaccia",
}
```

Then update every `image:` line where the photo and product don't match. Use real, distinct photos for at least the top 8 sellers; reuse generic shots only for filler.

### 1.4 Drop the collage assets from the hero / story / shop sections

`collage-focaccia.png`, `collage-shop.png`, `collage-storefront.png`, `collage-dolci.png` are stitched-together tile-mosaics with visible borders. They look amateur. Replace with single photos:

| Surface | Current (collage) | New (single photo) |
|---|---|---|
| Hero | `collage-focaccia.png` | `p-hero-rossa.jpg` |
| Story section | `collage-shop.png` | New: a wide photo of the inside of the shop (re-shoot if necessary; for now use `p-interior.jpg` cropped wider) |
| Storefront strip | `collage-storefront.png` (greyscale, looks pre-opening) | `p-storefront.jpg` in color, with a "Park Street since 2024" caption |
| Dolci | `collage-dolci.png` | `p-bomboloni-dusted.jpg` |

### 1.5 Photo backlog to request from the owners

Bring this list to the meeting:

1. A **wide horizontal shot of the storefront on Park Street** in afternoon light.
2. A **portrait of Ricardo and Chiara** at the counter (or behind the case). Color, candid, not posed.
3. **Hand shots** — Ricardo folding croissants, sprinkling salt, stretching dough. These sell craft.
4. A **clean overhead** of a full-sheet rossa, freshly cut, on parchment.
5. A **horizontal bomboloni** shot on a tray with three obvious fillings labeled.
6. An **office-lunch / family-table** scene — focaccia sliced on a board with a glass of wine and a few people in soft focus.

These are the photos that make the difference between a "nice site" and a *gallery-quality* food site.

---

## 2. Hero & Above-the-Fold Redesign

The current hero is decent typography next to an amateur image. Fixing the image fixes 70% of the impression. The other 30% comes from a few structural tweaks:

### 2.1 Top bar

```tsx
// BEFORE
<a className="brand" href="#top" aria-label="Daje Medfield home">
  <span className="brand-seal">
    <Image src={images.logo} alt="" width={84} height={84} priority />
  </span>
  <span className="brand-copy">
    <span>Daje<span>.</span></span>
    <small>{brand.shortSlogan}</small>
  </span>
</a>

// AFTER — drop the seal in the topbar, let typography lead
<a className="brand" href="#top" aria-label="Daje Medfield home">
  <span className="brand-copy">
    <span>Daje<span>.</span></span>
    <small>Roman bakery · Medfield</small>
  </span>
</a>
```

Keep the gold/silver seal as the favicon and as a footer mark. It's a beautiful sticker; it's a noisy logo.

### 2.2 Hero copy

Promote `Crafted by hand. Rooted in Italy.` from a sub-line to the **eyebrow + H1 frame**. The current "Roman focaccia, pastries, and antipasto in Medfield." is a directory listing — clear but flat.

```tsx
// AFTER
<p className="hero-eyebrow">Crafted by hand. Rooted in Italy.</p>
<h1>
  Roman focaccia,<br />
  warm out of the oven<span>.</span>
</h1>
<p className="hero-lede">
  Slow-fermented focaccia, hand-laminated croissants, and bomboloni —
  baked fresh on Park Street. Walk in for the case while it lasts,
  or text to reserve a tray for the weekend.
</p>
```

### 2.3 Social proof above the fold

Add a single, restrained row under the hero CTAs:

```
★ 4.9   ·   47 Google reviews   ·   Open Tue-Sun
```

Place it directly above (not below) the meta strip. Trust signals belong before details.

### 2.4 Hero buttons

Currently three CTAs (Text, View Menu, Plan Party). Keep three but tighten language and visual weight:

```
[ Text to Pre-Order ]  primary, pomodoro
[ View Menu       ]    secondary, outline
[ Plan Party Order ]   tertiary, link-style (no border, just underline-on-hover)
```

Three primary-weight buttons compete for attention. One primary, one secondary, one quiet tertiary is the rhythm.

### 2.5 Hero image rules

- Single image, full bleed (no border, no badge overlapping it).
- 4:3 or 3:4 aspect; never 1:1 (boring) and never widescreen (kills the food).
- Real food, real shop, real light. **No stock photography. Ever.**
- Add `priority` + `fetchpriority="high"` + AVIF source.

---

## 3. Menu Experience

The order builder is already strong. The browsing layer is where customers hesitate.

### 3.1 Add photos to every menu item card

The data model already has `image` per item. Render it in the menu cards (not just the cart preview rail).

### 3.2 Add inline price per flavor

```
Rossa alla Romana          $7 regular  ·  $16.50 large  ·  $33 sheet
Tomato, chili, EVOO        Pomodoro
[Add to order]             [⭐ Best seller]
```

Right now you have to pick a size first, then a flavor, then see the price. Surface all three.

### 3.3 "Best seller" / "New" / "Seasonal" badges

The data model has `featured: true`. Render a small ribbon on those cards. The data model does **not** have a `seasonal` flag — add it:

```ts
export type MenuItem = {
  // ...
  featured?: boolean;
  seasonal?: boolean;  // NEW
  newThisMonth?: boolean;  // NEW
};
```

### 3.4 Allergen and dietary tags

Add a quiet line below `notes`:

```ts
{
  id: "romana",
  // ...
  dietary: ["vegetarian"],  // NEW
}
```

Rendered as: `Vegetarian · Contains gluten`. Keep it factual, not promotional.

### 3.5 "Today's Case" — optional curated availability

A fifth tab on the menu that the owner can populate with 5-8 items they actually have in the case **today**. Owner toggles via `daje-data.ts`:

```ts
export const todaysCase = {
  enabled: false,                    // owner flips when they remember
  asOf: "2026-05-13",                // shown to customer
  items: [
    { id: "rossa",     status: "available" },
    { id: "rosemary",  status: "low" },
    { id: "margherita", status: "sold-out" },
  ],
};
```

Even if updated once a week, it's a strong trust signal. If updated daily, it's a moat.

### 3.6 Surface antipasto board in the focaccia tab too

It's hidden in the "Party & Catering" tab. The antipasto board is the highest-margin SKU on the menu. Put it on a hero card on every tab, with the new photo and a clear "needs 5 days" badge.

---

## 4. Ordering Flow Refinements

The cart → SMS draft system is the soul of this site. Don't break it. A few additions:

### 4.1 Save customer info in localStorage

For repeat customers. No login, no account, no PII server-side:

```ts
// new file: src/lib/customer-memory.ts
const KEY = "daje:customer";
type SavedCustomer = { name?: string; phone?: string; email?: string };

export function rememberCustomer(c: SavedCustomer) {
  try { localStorage.setItem(KEY, JSON.stringify(c)); } catch {}
}
export function recallCustomer(): SavedCustomer | null {
  try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch { return null; }
}
```

A "Remember me on this device" checkbox in the order form. Off by default for privacy; opt-in.

### 4.2 Confirmation receipt via email

When the user opens the SMS draft, also fire a `mailto:` link **as a backup** containing the same body, so the customer has a record. Or: optional "email me a copy" form field that calls a simple API route (Resend / SendGrid).

### 4.3 Make pickup expectations explicit on submit

After tapping "Open SMS draft," show a final mini-summary screen:

```
You're about to text Daje:

  Antipasto Board (Roman + Rosemary) — $79.95
  Pickup: Sat May 18, 9:30–11:30 AM
  Order ID: DAJE-3F2A4

Daje will reply within a few hours to confirm
availability and payment before baking.
```

This is the moment of expectation-setting. It prevents the "I texted but never heard back" panic.

### 4.4 Quick text reorder

For a returning customer, surface their last order ("Reorder Sunday Brunch Tray for next Saturday?") on the menu page. Pure localStorage trick — no server.

### 4.5 Call fallback near every CTA

Below every primary order button, in small body text:

```
Not sure? Call us at 508-810-7292 during open hours.
```

This is the safety valve that lets first-time customers commit.

---

## 5. Trust & Social Proof

### 5.1 Wire live Google reviews

Get the Place ID and API key. Add to `.env.local` and Vercel project envs:

```
NEXT_PUBLIC_GOOGLE_PLACE_ID=...
GOOGLE_PLACES_API_KEY=...
```

Hide the developer-facing source note when in fallback mode. Don't tell customers about config:

```tsx
// remove this entirely or wrap in process.env.NODE_ENV === "development"
{data.source === "fallback" ? (
  <p className="reviews-source-note">
    Live Google reviews refresh hourly once <code>GOOGLE_PLACES_API_KEY</code> ...
  </p>
) : ...}
```

### 5.2 Surface aggregate rating in the hero

`★ 4.9   ·   47 Google reviews` directly under the buttons. One line, no card, no border.

### 5.3 Owners' faces on the story section

Replace the greyscale storefront collage with a real color photo of Ricardo and Chiara. Faces > logos.

### 5.4 "As seen on" if applicable

If the Boston Globe, MetroWest Daily, or any local paper has covered the bakery, add a quiet logo strip below the hero. If not, skip.

### 5.5 Press / media kit

Add a `/press` route with: high-resolution logo (the gold/silver seal is perfect here), 4-6 hero-quality photos, a 50-word and 150-word "about" blurb, owner names, contact email. This costs nothing and pays off when a journalist or food blogger emails.

---

## 6. Revenue Levers

### 6.1 Holiday banner

The toggle is already built. The maintenance contract should include a calendar of dates:

| Holiday | Toggle on | Toggle off | Pickup window |
|---|---|---|---|
| Mother's Day | 14 days before | day after | Friday + Saturday before |
| Easter | 21 days before | Easter Monday | Holy Saturday |
| Memorial Day | 10 days before | day after | Saturday |
| July 4 | 14 days before | July 5 | July 3 |
| Thanksgiving | 21 days before | Black Friday | Wed before |
| Christmas | 30 days before | Dec 26 | Dec 22–24 |
| New Year's Eve | 14 days before | Jan 2 | Dec 30–31 |
| Valentine's Day | 10 days before | Feb 15 | Feb 13–14 |

Put this in `docs/calendar.md` so the developer never forgets.

### 6.2 Weekend pre-order reminder

Add a *quiet* yellow banner on Thursdays automatically that says:

```
Pre-order weekend pickups by Friday at 4 PM
```

```ts
// src/lib/banners.ts
import { hours } from "./daje-data";

export function isWeekendReminderActive(now = new Date()): boolean {
  const day = now.getDay();          // 0=Sun, 4=Thu
  return day === 4 || (day === 5 && now.getHours() < 16);
}
```

### 6.3 Email / SMS capture

A single, optional field at the bottom of the page:

```
Want a heads-up when bomboloni come out of the oven?
[ Email or phone ]   [ Notify me ]
```

Backed by a simple list (Buttondown / Resend / EmailOctopus). Owner texts the list when something special happens (limited drops, seasonal items, holidays). **Not** a marketing newsletter — a curiosity list.

### 6.4 Gift cards (later)

Square gift cards integrate via URL. Add a single product card. No backend work. Q3 priority.

### 6.5 Office-lunch landing page

`/office-lunches` route with: standing-order intake, sample weekly menu, pricing for 10 / 20 / 30 people, "Friday-by-Wednesday" deadline, and a single intake form that texts Daje + emails the developer for follow-up.

### 6.6 Neighborhood landing pages (SEO)

`/medfield`, `/dover`, `/sherborn`, `/walpole`, `/needham`, `/westwood`. Each page:

- Hero photo (can be the same).
- "Daje is X miles from [town] center."
- Driving directions.
- Same menu / order flow.
- Town-specific copy (one paragraph).
- Schema.org `areaServed`.

This is a slow burn but compounds with Google.

### 6.7 Instagram-to-order

Add a hashed deep-link in the bakery's IG bio that pre-fills SMS with an item ID:

```
https://www.dajemedfield.com/?item=rossa-sheet
```

→ pre-fills the cart with a Full Sheet Rossa. → opens SMS draft.

Reduces "I saw this on Instagram, can I get one?" friction to a single tap.

---

## 7. Design System Refinements

### 7.1 Tokens (already in `:root`)

Confirmed solid:
- `--cream` `#f4ece0`
- `--paper` `#fbf7ef`
- `--ink` `#1b1511`
- `--pomodoro` `#ad321f`
- `--olive` `#58652c`
- `--gold` `#d8aa3e`

Add:
- `--shadow-card-rest: 0 2px 8px rgba(27, 21, 17, 0.06);`
- `--shadow-card-hover: 0 12px 30px rgba(27, 21, 17, 0.10);`
- `--motion-fast: 160ms;`
- `--motion-normal: 280ms;`
- `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);`

### 7.2 Hover and focus states

`.case-tile`, `.bundle-card`, `.revenue-grid article` all need a hover lift:

```css
.case-tile {
  transition: transform var(--motion-normal) var(--ease-out-expo),
              box-shadow var(--motion-normal) var(--ease-out-expo);
}
.case-tile:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-card-hover);
}
.case-tile:focus-visible {
  outline: 3px solid rgba(173, 50, 31, 0.42);
  outline-offset: 4px;
}
```

### 7.3 Section numbering (one bug)

`07 - Customer reviews` appears *after* `06 - Questions` because the reviews section is rendered between the menu and the story in source order but the section-num strings are out of sequence. Reorder:

```
01 - Party and catering
02 - From the case      (customer favorites — currently no number)
03 - Pickup bundles     (currently no number)
04 - Menu               (currently inside OrderSystem with own header)
05 - Reviews
06 - Our story
07 - The craft
08 - From the case      (gallery)
09 - Visit
10 - Questions
```

Or simpler: drop the numbering entirely. Magazine-style numbering is opinionated but introduces ongoing maintenance cost.

### 7.4 Typography sizing

`--text-hero` clamps from 3rem to 8rem (48-128 px). At 1440 wide this lands around 96 px, which is gallery-strong but slightly oversized for the available image weight. Trim to `clamp(2.5rem, 0.5rem + 5.5vw, 6.5rem)` — caps at 104 px on large displays, lands at 88 px at 1440.

Body copy `--text-base` should be `clamp(1rem, 0.92rem + 0.4vw, 1.125rem)` — currently inherits browser default. Bump intentionally.

### 7.5 Motion (with `prefers-reduced-motion`)

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Add this once globally. Anything you animate (ribbon, hover lifts, scroll reveals) inherits the override.

### 7.6 Ribbon marquee

If you intend the top ribbon to scroll, add the animation:

```css
.ribbon { overflow: hidden; }
.ribbon-track {
  display: flex; width: max-content; gap: 48px;
  animation: ribbon 42s linear infinite;
}
@keyframes ribbon {
  to { transform: translateX(-50%); }
}
```

Duplicate the content inside `.ribbon-track` (render `<span>`s twice) so the scroll wraps seamlessly. Pause on hover.

If you do **not** intend it to scroll, drop the marquee structure and make it a static `<aside>` with a line of comma-separated facts.

---

## 8. Performance & Infrastructure

### 8.1 Targets (2026 Core Web Vitals)

| Metric | Target |
|---|---|
| LCP (largest contentful paint) | < 2.0s on 4G mobile |
| INP (interaction to next paint) | < 200ms |
| CLS (cumulative layout shift) | < 0.05 |
| FCP (first contentful paint) | < 1.2s |
| TBT (total blocking time) | < 100ms |
| JS budget (gzipped) | < 150 KB initial, < 250 KB total |
| Image budget per page | < 1.5 MB total transferred |

### 8.2 Image strategy

- Use `next/image` everywhere (already done).
- Provide explicit `sizes` for responsive images (already done partially).
- Convert all hero and case-rail photos to AVIF source. `next/image` does this when configured:

```ts
// next.config.ts
const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [320, 384, 640, 768, 1024, 1280, 1440, 1920],
    imageSizes: [96, 128, 160, 240, 360, 480, 640],
    minimumCacheTTL: 60 * 60 * 24 * 7,  // 7 days
  },
};
```

- Compress source originals down to **1600 px long-edge max** before committing.
- Remove the unused `collage-*.png` files after the swap.

### 8.3 Font strategy (already good)

`next/font/google` for Instrument Serif, Inter Tight, JetBrains Mono. This:
- self-hosts the font files,
- inlines `font-display: swap`,
- eliminates a render-blocking request to fonts.googleapis.com.

Don't add a 4th font. Three is the ceiling.

### 8.4 Code splitting

The `OrderSystem` component is 800 lines and `"use client"`. It loads the entire menu data + lead-time logic on first paint. Defer it:

```tsx
// in page.tsx
import dynamic from "next/dynamic";
const OrderSystem = dynamic(
  () => import("@/components/order-system").then((m) => m.OrderSystem),
  { ssr: true, loading: () => <OrderSystemSkeleton /> }
);
```

Render a static skeleton that matches the order section's dimensions to prevent CLS.

### 8.5 GoogleReviews component

Already client-side and fetches from `/api/reviews`. Make sure:

- The route uses `revalidate: 3600` (1 hour) on the response.
- The fallback fires immediately so the section never blocks paint.
- Wrap the fetch in a 1.5s timeout — slow Google API responses should not delay anything.

### 8.6 Hosting

Vercel (Fluid Compute). Already a good fit:
- ISR for the homepage with 1-hour revalidation.
- Edge cache for `/photos/*`.
- Vercel Analytics for real Core Web Vitals.

### 8.7 Domain

Confirm:
- `www.dajemedfield.com` resolves to the Vercel deployment.
- `dajemedfield.com` 301 redirects to `www.`.
- SSL certificate covers both apex and `www`.
- `tel:` and `sms:` links work on iOS Safari + Android Chrome (manually test on both).

---

## 9. Accessibility (WCAG 2.2 AA)

| Issue | Fix |
|---|---|
| No skip link | Add `<a className="skip-link" href="#main">Skip to content</a>` at the top of `<body>`; hide off-screen until focused. |
| `aria-hidden="true"` on `<Wheat />` icons | Already done — good. |
| `details/summary` in FAQ | Verify keyboard works on Safari. |
| Color contrast on `.section-num` (mono accent on cream) | Verify ≥ 4.5:1; current `var(--ink-soft)` may fall short. Use a darker variant. |
| Sticky bottom mobile bar overlaps content | Add `padding-bottom: 88px` on `<main>` so the last paragraph isn't hidden behind it. |
| Forms in OrderSystem | Ensure every `<input>` has an associated `<label>`. Verify with axe. |
| Focus order | Tab through the entire page once. Confirm logical order. |
| Reduced motion | Add the global `prefers-reduced-motion` media query (see §7.5). |
| Image alt text | Replace all `alt=""` with descriptive alt for non-decorative images (revenue-grid in particular). |

Run axe-core via Playwright as part of CI. Block builds on critical/serious violations.

---

## 10. SEO / GEO / AEO / AIO

### 10.1 Already strong

- JSON-LD: `Bakery`, `Restaurant`, `LocalBusiness`, `Menu`, `FAQPage`, `OrderAction`.
- Opening hours by day.
- Geo coordinates.
- areaServed list of nearby towns.
- Sitemap, robots, manifest.
- `llms.txt` (GEO / AIO basics).
- FAQ section answers conversational queries.

### 10.2 Fix `paymentAccepted`

The current value `"Daje confirms payment before baking"` is prose. Schema.org expects an enum or comma-list:

```ts
paymentAccepted: "Cash, Credit Card, Venmo, Zelle",  // confirm actual accepted methods
```

The "confirms before baking" claim moves to a FAQ answer.

### 10.3 Add `acceptsReservations`

```ts
acceptsReservations: false,  // bakery walk-ins + pre-orders, not table reservations
```

### 10.4 Add `Review` and `AggregateRating` schema (live Google integration)

When the GoogleReviews API succeeds, inject reviews into the JSON-LD so rich snippets show stars in search.

### 10.5 Local-business signals

- Add a real-time `currentlyOpen` flag at the top of the Visit section.
- Add an embedded Google Map (iframe) with `loading="lazy"`. Lazy-loading keeps it out of LCP path.
- Add `geo.position` meta tag.

### 10.6 Internal linking

- Each focaccia detail page (when built — see §11) should link to the antipasto board, the bundles, and the menu top.
- Each neighborhood landing page (§6.6) should link to the menu and the visit section.

### 10.7 GEO / AEO for AI assistants

The `llms.txt` is a start. Expand to include:

- The full menu (text-only, with prices and lead times).
- Hours per day, in plain text.
- Address and phone.
- A 200-word "About Daje" paragraph.
- An "If you want to order" section with the SMS shortcode.

Goal: when ChatGPT, Perplexity, or Gemini gets asked "best Italian bakery near Medfield" the answer is **Daje, with the correct phone number and pre-order behavior.**

---

## 11. Sub-page Architecture (Phase 2)

The current site is one long scroll. Add three new routes (or three new sections that look like routes) to capture intent:

### 11.1 `/menu` (already accessible via `#menu`, but a dedicated route helps SEO)

Same OrderSystem component, but indexable as `/menu` with a focused meta description and own JSON-LD `Menu` entry.

### 11.2 `/party` (currently `#party-orders`)

Promote to a real route. Add:

- Antipasto board hero photo + 200 words of detail.
- Full sheet focaccia pricing for 20-22.
- Office lunch standing-order intake.
- Holiday pre-order calendar.
- Three customer-quote testimonials specific to party orders.

### 11.3 `/story` (currently `#story`)

Real route. Add:

- Ricardo's bio (3-4 paragraphs).
- The Roman-bakery tradition (focaccia romana, what it is, what makes it different).
- A timeline ("Trained in Rome → 20+ years in pro kitchens → opened Daje 2024").
- Big photo of the owners.

### 11.4 `/press` (new)

For journalists. See §5.5.

---

## 12. Maintenance Contract (developer-as-partner)

You said you'll maintain the site. Set the expectation in writing — for yourself and for the owners.

### 12.1 What the owners can text the developer for

- Price change.
- Add a new menu item.
- Mark an item as "sold out today" or "back next week."
- Toggle the holiday banner.
- Change the hours for a one-day closure.
- Swap a photo.
- Update the owner story.
- Add a customer favorite to the rail.
- Add a bundle.

Target turnaround: **same day** (under 2 hours of receiving the text).

### 12.2 What the developer does proactively

- Monthly: check Lighthouse, Vercel Analytics, console errors.
- Quarterly: image audit (any new photos to swap in?).
- Quarterly: SEO audit (rankings for "italian bakery medfield," "focaccia metrowest").
- Before each holiday: flip the banner, write the copy, test the SMS draft.
- Annually: re-shoot priority photos; refresh the design tokens if needed.

### 12.3 A printed "How to update your site in 2 minutes" cheat sheet (for the owners)

```
HOW TO UPDATE YOUR SITE
======================

You don't have to do anything technical. Text me anytime.

But if you ever want to peek at the file that runs everything,
it's at src/lib/daje-data.ts in the project.

Common changes:
- Phone, address, email     →  the CONTACT block
- Hours                     →  the HOURS block (24-hour times)
- Mark a day as closed      →  set opens: null, closes: null
- Turn on holiday banner    →  enabled: true in upcomingHoliday
- Change a price            →  edit the regularPrice or price number
- Add a focaccia flavor     →  copy a row in FOCACCIA, edit the new row
- Hide an item temporarily  →  put // at the start of its row

Rules:
- Keep the "quotes" and trailing commas.
- Prices are plain numbers: 7.5  (no dollar sign, no quotes).
- One missing quote or comma stops the site from publishing.
  If you mess up, the most recent edit is the culprit.

Or just text me at [your number].
```

Tape this to the wall behind the counter.

### 12.4 Failure modes the developer should engineer for

| If this breaks | Fallback behavior |
|---|---|
| Google Reviews API key revoked | Site falls back to curated quotes (already implemented — verify) |
| Vercel down | Cached static page served from CDN |
| Domain expires | Set up auto-renew + monitoring (calendar reminder 60 days before) |
| `daje-data.ts` syntax error | Pre-commit hook + Vercel build fails loudly before deploy |
| Owner texts a hot fix | Developer responds, makes change, commits, deploys — all under 2 hours |

### 12.5 Pre-commit and CI guards

- `pnpm typecheck` on every commit.
- `pnpm lint` on every commit.
- `pnpm build` on every PR — catches `daje-data.ts` syntax errors.
- Lighthouse CI (optional) on every preview deploy.

---

## 13. Engineering Tasks (concrete checklist)

### 13.1 This week (before presenting)

- [ ] Generate and ship new hero photo (`p-hero-rossa.jpg`).
- [ ] Generate and ship the antipasto-board photo (`p-antipasto-board.jpg`).
- [ ] Generate and ship 5-8 high-quality focaccia close-ups.
- [ ] Generate and ship `p-bread-loaves.jpg`, `p-baguettes.jpg`, `p-bomboloni-dusted.jpg`, `p-bomboloni-filled.jpg`.
- [ ] Update `daje-data.ts` image mappings — every product points to the right photo.
- [ ] Replace hero `images.hero` with `p-hero-rossa.jpg`.
- [ ] Remove the topbar seal logo; keep wordmark only.
- [ ] Demote phone CTA, promote text CTA.
- [ ] Fix `paymentAccepted` in JSON-LD.
- [ ] Wire live Google Reviews (Place ID + API key).
- [ ] Hide developer-facing fallback note from customers.
- [ ] Confirm domain + SSL + redirect.
- [ ] Run Lighthouse on prod; capture the score.
- [ ] Test SMS draft on real iOS + Android.

### 13.2 Within 30 days

- [ ] Add `prefers-reduced-motion` global query.
- [ ] Add skip link.
- [ ] Add hover + focus states to cards.
- [ ] Add badges on featured items.
- [ ] Render menu items with inline photos.
- [ ] Add allergen / dietary tags.
- [ ] Add localStorage "remember me."
- [ ] Add final-order summary screen before SMS draft.
- [ ] Dynamic-import `OrderSystem`.
- [ ] Move `next.config.ts` to AVIF-first image strategy.
- [ ] Run axe-core; fix critical violations.

### 13.3 Within 90 days

- [ ] Build `/party` route.
- [ ] Build `/story` route.
- [ ] Build `/press` route.
- [ ] Build `/medfield`, `/dover`, `/sherborn` neighborhood landing pages.
- [ ] Wire SMS / email capture list.
- [ ] Wire Vercel Analytics.
- [ ] Add gift cards (Square integration).
- [ ] Add "Today's Case" optional toggle.
- [ ] Holiday banner calendar (auto-toggle by date).
- [ ] Expand `llms.txt`.

### 13.4 Year 1+

- [ ] Loyalty / repeat-customer rail.
- [ ] Recurring orders flow (already supported in data — promote in UI).
- [ ] Instagram-to-cart deep links.
- [ ] Lighthouse CI per PR.
- [ ] A11y audit by an external pair of eyes.

---

## 14. What NOT to build

Listing this explicitly so future-us is not tempted:

- ❌ Full online checkout (Stripe / Square cart) — fights the owners' "payment confirms before baking" rule.
- ❌ Delivery integration (DoorDash, UberEats, etc.) — kitchen workflow risk, brand risk.
- ❌ User accounts / login. localStorage is the only memory layer needed.
- ❌ A customer-facing dashboard.
- ❌ A blog. (No time, no ROI.)
- ❌ Pop-up modals on entry, exit-intent modals, or any modal that obstructs the page.
- ❌ Live chat widget.
- ❌ Cookie consent banner (no tracking cookies needed — pure SMS + reviews; verify with Vercel Analytics privacy settings).
- ❌ A "currency switcher" or "language switcher." One language, one currency, one town.
- ❌ Confetti, particles, scroll-jacked animations, parallax layers. The food is the spectacle.

---

## 15. Pitch-day brief (what to demo, in what order)

1. **Phone first.** Hand the phone, page already open, no preamble.
2. Let them scroll. **Don't narrate.** Watch their face.
3. After 30 seconds, ask: "What's the first thing that struck you?" Take notes verbatim.
4. Tap the customer-favorites rail. Read the auto-filled SMS draft aloud.
5. Walk through ordering an antipasto board: pick the focaccia pair, pickup window, send the text.
6. Tap a bundle. Show the SMS draft. Show how Daje's reply confirms.
7. Show the bottom mobile action bar. Tap Call, Text, Menu, Map. Each works.
8. Switch to laptop. Open `daje-data.ts`. Change the rosemary focaccia price from $7 to $8. Save. Refresh the site. They see the change. **This is the moment they buy in.**
9. Show the holiday banner toggle. Flip it on. Refresh. Show the yellow banner appear. Flip it off.
10. Close with: "I maintain this. You text me. Everything stays simple. The kitchen stays in control."

Ask, finally: "What would you change?" — and **listen.**

---

## 16. Glossary (for the developer's own reference)

- **CLS** — Cumulative Layout Shift. How much the page jumps around as it loads.
- **LCP** — Largest Contentful Paint. When the biggest above-the-fold element finishes drawing.
- **INP** — Interaction to Next Paint. How long the page takes to respond to taps/clicks.
- **TBT** — Total Blocking Time. How long the main thread is busy.
- **AVIF / WebP** — Modern image formats. 30-50% smaller than JPEG at equivalent quality.
- **AAA / AA (WCAG)** — Accessibility conformance levels. Aim for AA on body text and interactive controls.
- **GEO** — Generative Engine Optimization. Helping AI assistants give correct answers about you.
- **AEO** — Answer Engine Optimization. Same family.
- **AIO** — Artificial Intelligence Optimization. Same family.
- **JSON-LD** — JSON for Linking Data. Structured data Google + AI parse for rich results.
- **ISR** — Incremental Static Regeneration. Serve a static page, refresh in the background.

---

## 17. Done is better than perfect

This plan is long because the developer needs it long. The owners do not.

For them, the message is:

> "Roman bakery. Real photos. Easy text-to-order. One file you can edit. I keep it running. You bake the bread."

Ship the photo fixes. Ship the hero. Ship the topbar simplification. Then book the meeting.
