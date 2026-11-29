# ACETATE — Official Fan Community & Membership Platform

A production-ready marketing and application site for an artist fan community,
built around three offers: **Fan Card**, **Membership** and **Partnership**.

Every page is statically generated. There is no database, no backend and no
third-party script — applications are handled by email with pre-written
messages, which is what the business actually does today. See
[`docs/INTEGRATIONS.md`](docs/INTEGRATIONS.md) for where payment, accounts,
a CMS and the rest plug in later.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4

---

## Quick start

```bash
npm install
```

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

Open <http://localhost:3000>.

```bash
npm run build && npm start
```

### Deploy

The site is a static Next.js app and deploys to any Node host. On Vercel,
import the repository and set the environment variables from `.env.example` in
Project Settings → Environment Variables. No build configuration is needed.

---

## The five things you came here to change

Everything the business owns is in **two files**. You do not need to touch a
component to rebrand or reprice the site.

### 1. The official email address

`src/config/site.ts`, line 1 of the config block — currently live:

```ts
export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "acetate42@outlook.com";
```

Change it here, **or** set `NEXT_PUBLIC_CONTACT_EMAIL` in `.env.local` and
leave the code alone.

That one value feeds the footer, the trust section, the contact page, all
three application dialogs, every "Email to apply" button and every generated
`mailto:` link.

> If it is ever set to something that is not a valid address, the site does
> not render broken links: the apply buttons disable themselves and a notice
> explains the address is being finalised, while still showing the full
> message so visitors can copy it. A `mailto:` pointing at a placeholder would
> look unprofessional and lose the application.

Optional split inboxes:

```bash
NEXT_PUBLIC_PARTNERSHIP_EMAIL="partnerships@yourbrand.com"
NEXT_PUBLIC_SUPPORT_EMAIL="support@yourbrand.com"
```

### 2. The company / artist name

Same file, the `BRAND` object:

```ts
export const BRAND = {
  name: "Acetate",             // everywhere on the site, and in every email body
  shortName: "Acetate",        // the card artwork and tight spaces
  monogram: "AC",              // the favicon
  url: "https://example.com",  // REQUIRED for correct SEO and sitemap URLs
  legalEntity: "[REGISTERED COMPANY NAME]",
  registrationNumber: "[COMPANY REGISTRATION NUMBER]",
  registeredAddress: "[REGISTERED BUSINESS ADDRESS]",
  // ...
};
```

The name is stored in **sentence case** because it is read inside sentences
and inside every generated email ("Hello Acetate,"). The header, footer and
credential set it in capitals through the `.wordmark` class in
`src/app/globals.css` — a typographic choice, not a change to the data. Remove
that class if you ever want the wordmark mixed-case.

To confirm nothing was missed after renaming:

```bash
grep -rn "BRAND NAME" src/ --include=*.tsx --include=*.ts
```

That should return nothing.

### 3. Prices

`src/content/programs.ts` — each programme has two fields:

```ts
price: "[PRICE]",
priceNote: "One-time issue fee. Payment options are confirmed by email.",
```

Changing them updates the rate card, the programme page and the cross-links
between programmes. Partnership is `"[CONTACT US]"` and automatically renders
at a smaller size so a quoted price never breaks across its column.

### 4. Benefits and conditions

Same file. Each programme has a `benefits` array and a `conditions` array:

```ts
benefits: [
  { title: "Up to 80% off eligible tickets",
    detail: "Discounts of up to 80% on tickets for participating shows..." },
],
conditions: [
  "Benefits apply to eligible events, shows, songs and programmes only...",
],
```

Add, remove or reorder freely — the homepage shows the first four or six and
counts the rest automatically, and the programme page lists all of them.

`conditions` is the small print. It is rendered on the programme page **and**
pulled into `/legal/programme-terms`, so the promise and the limit on that
promise can never drift apart.

### 5. Images

See [`public/images/README.md`](public/images/README.md). Short version: drop
a file in the right folder and set one `src`. Until then every image slot
renders a designed placeholder, not a broken image.

---

## All content files

| What | File |
|---|---|
| Email, brand, navigation, social, support hours | `src/config/site.ts` |
| Programmes: prices, benefits, conditions, email templates | `src/content/programs.ts` |
| Shows and tour dates | `src/content/events.ts` |
| Releases and early-access material | `src/content/music.ts` |
| Community and charity initiatives | `src/content/community.ts` |
| FAQ | `src/content/faq.ts` |
| Testimonials | `src/content/testimonials.ts` |
| About copy | `src/content/about.ts` |
| Trust and security statements | `src/content/trust.ts` |

---

## Project structure

```
src/
├── app/                        Routes — one folder per URL
│   ├── layout.tsx              Font, metadata, header/footer, dialog provider
│   ├── page.tsx                Homepage (composes the sections below)
│   ├── fan-card/               ─┐
│   ├── membership/              ├ all three render <ProgramPage programId="…" />
│   ├── partnership/            ─┘
│   ├── about|events|music|community|faq|contact/
│   ├── legal/                  terms · privacy · refunds · programme-terms
│   ├── icon.tsx                Generated favicon
│   ├── opengraph-image.tsx     Generated social share card
│   ├── sitemap.ts              Generated from NAV_LINKS + LEGAL_LINKS
│   ├── robots.ts
│   ├── not-found.tsx
│   └── globals.css             Design tokens and component classes
│
├── components/
│   ├── layout/                 SiteHeader · SiteFooter · PageHeader · LegalPage
│   ├── sections/               The homepage, section by section
│   ├── programs/               ProgramPage template · Credential (the card)
│   ├── apply/                  ApplyProvider · ApplyButton ·
│   │                           ApplicationInstructions · CopyButton
│   └── ui/                     SectionHead · MediaFrame
│
├── config/site.ts              ← EMAIL AND BRAND NAME LIVE HERE
├── content/                    ← ALL COPY LIVES HERE
└── lib/
    ├── email.ts                Builds the mailto links and message templates
    ├── seo.ts                  Metadata and structured-data helpers
    └── utils.ts

docs/INTEGRATIONS.md            Payment, accounts, CMS, analytics — where each plugs in
public/images/README.md         Where to put photography
```

---

## Design system

Two surfaces, like a printed show programme: **ink** stock for the cinematic
moments, **paper** stock for everything that has to be read and trusted.

| Token | Value | Used for |
|---|---|---|
| `--color-ink` | `#14110f` | Warm printing black — hero, events, community |
| `--color-paper` | `#e4e0d6` | Uncoated press stock — programmes, pricing, FAQ, terms |
| `--color-oxblood` | `#5c1a1f` | Brand colour — primary actions, member credential |
| `--color-brass` | `#b08a4a` | Credential foil, list markers, small marks only |

One typeface, **Archivo**, used in three voices via its width axis:
`.voice-display` (expanded, tight) · body (normal) · `.voice-data` (narrow,
tabular figures for dates, prices and card numbers).

All tokens are in `src/app/globals.css` under `@theme`. Changing a value there
updates the entire site.

### The credential

`src/components/programs/Credential.tsx` draws the Fan Card and Membership
cards in pure CSS at real ID-1 card proportions, including the engraved
guilloche and brass foil edge. It sizes from its container, so the same
component is the hero artwork and the thumbnail. There is no image to
commission, nothing to download, and nothing that can 404.

---

## Quality baseline

Verified on this build, not assumed:

- **Accessibility** — one `<h1>` per page, no heading-level skips, every image
  has an `alt`, every control has an accessible name, visible focus rings,
  a skip link, and `prefers-reduced-motion` respected. The application dialog
  uses the native `<dialog>` element, so focus trapping, Escape and focus
  restoration are the browser's. Body text meets WCAG AA contrast on both
  surfaces.
- **No-JavaScript** — the FAQ (`<details>`) and the full application
  instructions on every programme page work with scripting disabled. The
  dialog is an accelerator, not the only route.
- **Responsive** — no horizontal overflow at 320, 390, 768 or 1024 px.
- **SEO** — per-page title, description, canonical, Open Graph and Twitter
  tags; `Organization`, `FAQPage`, `MusicEvent` and `BreadcrumbList`
  structured data; generated `sitemap.xml` and `robots.txt`.
- **Performance** — 14 content pages, all statically prerendered; ~31 KB gzipped HTML for
  the homepage, one self-hosted variable font, zero third-party scripts, and
  no image requests until real photography is added.

```bash
npm run build   # typechecks and prerenders every route
npm run lint
```

---

## Before launch

- [ ] Set `NEXT_PUBLIC_CONTACT_EMAIL` to the real inbox and send a test to it
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the production domain (SEO depends on it)
- [ ] Fill in the company registration details in `src/config/site.ts`
- [ ] Check trademark clearance and secure the domain for the Acetate name
- [ ] Set real prices in `src/content/programs.ts`
- [ ] **Have a lawyer complete the four pages in `src/app/legal/`** — they are
      structural drafts with `[BRACKETED]` decisions, not finished policies
- [ ] Replace the placeholder testimonials with real, permissioned quotes
- [ ] **Replace the eleven AI-generated stand-in images with real photography** —
      the three release artworks are the most urgent, since invented sleeve art
      misrepresents the release itself (`public/images/README.md`)
- [ ] Verify the ticket-benefit wording matches what promoters have agreed
- [ ] Set up SPF, DKIM and DMARC on the sending domain so application replies
      do not land in spam
