# Working in this repository

## Where things live
- **Copy** is in `src/content/*.ts`, never hard-coded in components.
- **Brand name and the contact email** are in `src/config/site.ts`. Nothing
  else should define them.
- **Design tokens** are in `src/app/globals.css` under `@theme`. Use the
  tokens (`text-bone-dim`, `border-ink-line`, …), not raw hex values.

## House rules
- Keep every benefit claim conditional where it depends on availability
  ("eligible", "selected", "participating", "subject to availability"). The
  legal exposure here is real.
- Never ask a visitor for a password, PIN, card number, CVV or identity
  document. Not in copy, not in a form, not in an email template.
- A programme's `conditions` array feeds both the programme page and
  `/legal/programme-terms`. Edit it in one place.
- Cache Components is enabled, so a non-deterministic value (`new Date()`,
  `Math.random()`) at render time fails the build. Isolate it behind
  `"use cache"` — see `src/components/layout/CopyrightYear.tsx`.
- Body text must stay at WCAG AA contrast on both surfaces. Do not reach for
  an opacity modifier (`text-bone-dim/70`) to soften text; use the token.

## Checks
```bash
npm run build
```
<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
