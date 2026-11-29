# Adding the systems this site was built to accept

The site ships deliberately without a backend: nothing to breach, nothing to
maintain, and every page is static. The seams below are where each system
plugs in when it is needed. Work down the list — each one is independent.

---

## 1. Online payment

**Today:** applications arrive by email and the team sends payment options per
country. The site says this plainly (`PAYMENT_NOTICE` in
`src/content/trust.ts`), which is both honest and legally safer than implying
a checkout exists.

**Where it plugs in**

| Step | File |
|---|---|
| Add a "Pay now" button beside the apply button | `src/components/sections/RateCard.tsx` |
| Create the checkout session | `src/app/api/checkout/route.ts` *(create)* |
| Receive the payment confirmation | `src/app/api/webhooks/stripe/route.ts` *(create)* |
| Real prices to charge | `src/content/programs.ts` → each `price` |
| Remove the "payment options by email" copy | `src/content/trust.ts` → `PAYMENT_NOTICE` |

```ts
// src/app/api/checkout/route.ts
import Stripe from "stripe";
import { getProgram, type ProgramId } from "@/content/programs";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: Request) {
  const { programId } = (await request.json()) as { programId: ProgramId };
  const program = getProgram(programId);          // single source of truth
  // ...create and return the session URL
}
```

**Before you switch it on**
- Price IDs belong in the payment provider, not in this repo. Keep
  `src/content/programs.ts` as the *display* price and reconcile the two.
- `STRIPE_SECRET_KEY` must **never** be prefixed `NEXT_PUBLIC_` — that would
  publish it to every visitor.
- Always verify the webhook signature. Never grant a membership from a
  client-side success redirect alone.
- Update the Refunds policy (`src/app/legal/refunds/page.tsx`) to match what
  the provider actually supports.

---

## 2. Email automation and transactional mail

**Today:** `mailto:` links, built in `src/lib/email.ts` from
`buildApplication()`.

**The move:** keep `buildApplication()` as the single source of the message
body and post it to an API route instead of handing it to the mail client.
Nothing else needs to change — the template stays in one place.

```ts
// src/app/api/apply/route.ts  (create)
import { buildApplication } from "@/lib/email";

export async function POST(request: Request) {
  const form = await request.json();
  const application = buildApplication(form.programId);
  // 1. send to the team inbox (application.to, application.subject)
  // 2. send the applicant an acknowledgement
  // 3. write a record to the CRM
}
```

Then swap the dialog's "Open in email app" button for a real form. The dialog
lives in `src/components/apply/ApplyProvider.tsx`; the static instructions in
`src/components/apply/ApplicationInstructions.tsx` can stay as the no-JS
fallback.

**Add spam protection at the same time** — an unprotected public form will be
abused within days. Vercel BotID or a hCaptcha/Turnstile check on the route.

---

## 3. User accounts, membership login and a member dashboard

Nothing in the current build assumes anonymity, so this is additive.

1. Add an auth provider and a `src/app/(member)/` route group.
2. Put the dashboard behind it at `src/app/(member)/dashboard/page.tsx`.
3. Protect the group in `src/proxy.ts` (Next.js 16's middleware file).
4. Add "Sign in" to `NAV_LINKS` in `src/config/site.ts` — the header, footer
   sitemap and mobile menu all read from that one array.

---

## 4. Digital cards and QR verification

The card is already a component, not an image:
`src/components/programs/Credential.tsx`. It takes `holder`, `number` and
`issued` props, so a logged-in member's real card is one line:

```tsx
<Credential variant="membership" holder={member.name} number={member.cardNumber} issued={member.issuedAt} />
```

`VerifyMark` in the same file is the placeholder square where a real QR code
goes. Generate the QR server-side from a signed token — never from the card
number alone, or anyone who sees a card can forge one. Verification endpoint:
`src/app/api/verify/[token]/route.ts`.

---

## 5. Event ticket management

`src/content/events.ts` is already shaped like a database table. Replace the
exported array with a fetch and the Events page and homepage both follow:

```ts
export async function getEvents(): Promise<ShowEvent[]> {
  "use cache";                 // Cache Components is enabled in next.config.ts
  return db.events.findMany({ where: { published: true } });
}
```

The `access` field on each event is what drives the benefit badges, so keep it
when you move to a database.

---

## 6. CMS

Every piece of copy already lives in `src/content/*.ts` with typed exports.
A CMS replaces the module body, not the consuming components:

| Content file | Suggested CMS model |
|---|---|
| `programs.ts` | Programme (with repeating Benefit and Condition) |
| `events.ts` | Event |
| `music.ts` | Release |
| `community.ts` | Initiative |
| `faq.ts` | FAQ entry (grouped) |
| `testimonials.ts` | Testimonial |

Keep the TypeScript types as the contract and make the CMS conform to them.

---

## 7. Newsletter, referrals, analytics

- **Newsletter** — add a form to `src/components/layout/SiteFooter.tsx`
  posting to `src/app/api/subscribe/route.ts`. Mark it clearly as separate
  from a programme application so consent is unambiguous.
- **Referrals** — add `referredBy` to the application payload, read from a
  `?ref=` parameter. The pre-written email templates in
  `src/content/programs.ts` would gain a "Referred by" line.
- **Analytics** — add the script in `src/app/layout.tsx`. **Update
  `src/app/legal/privacy/page.tsx` in the same commit** — it currently states
  that the site sets no tracking cookies, and a consent banner is required in
  the UK/EU before any non-essential cookie is set.

---

## 8. Admin dashboard

Keep it on a separate route group (`src/app/(admin)/`) behind authentication
and off the sitemap (`src/app/sitemap.ts` reads from `NAV_LINKS`, so admin
routes stay out automatically).
