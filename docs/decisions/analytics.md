# Decision: analytics

Whether the site measures how it is used, and with which tool. Its reader comes later, with one
question: can I change this, and what happens if I do? The starter's
analytics are off until `NEXT_PUBLIC_ANALYTICS` names a tool; see `src/lib/analytics.ts`.

## The question

- **The question:** Do we measure how users use Canal Corner, and with which tool?
- **The need or requirement behind it:** We want to track key steps linked to booking a pitch and browsing pitch formats and availability (requirements R1 and R2 in `docs/requirements.md`).

## Options considered

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No analytics | Collects no user data, adds no script to the site, and needs no extra account or plan. | We cannot see page views or track key events like `booking_saved` or `filter_used`. |
| Vercel Web Analytics (`@vercel/analytics`) | Already wired in `src/lib/analytics.ts` and `src/app/(site)/layout.tsx`; activates via `NEXT_PUBLIC_ANALYTICS=vercel` on our existing Vercel hosting without setting up another provider. On the free Hobby plan it includes 50,000 events/month and a 1-month reporting window. | Ties basic analytics to Vercel hosting. Custom events (`booking_saved`, `filter_used`) require a Pro or Enterprise plan and are not included on the free Hobby plan. |

## The decision

- **We chose:** Vercel Web Analytics (`@vercel/analytics`), switched on in production via `NEXT_PUBLIC_ANALYTICS=vercel`.
- **What we installed, and where its settings are:** `@vercel/analytics` was already integrated in the starter (`src/app/(site)/layout.tsx` renders `<Analytics />` only when `NEXT_PUBLIC_ANALYTICS === 'vercel'`, and `src/lib/analytics.ts` defines `filter_used` and `booking_saved`, forwarding events via `vercelTrack`, with `booking_saved` triggered on `src/app/(site)/pitches/[slug]/booked/page.tsx`). In PR #17 we added `.env.production` with `NEXT_PUBLIC_ANALYTICS=vercel`.
- **How we checked that it does what we expected:** On 24 December 2026, we opened `https://canal-corner-site.vercel.app/pitches/canal-arena` with DevTools Network open and reloaded the page; both `script.js` (`script`) and `view` (`fetch`, initiated by `script.js:1`) returned status `200`. We have not yet verified the Vercel Analytics dashboard directly or confirmed whether custom events appear there.
- **Who took part in the decision:** The decision participants were not recorded. `pablodiazcoppens-dot` enabled Vercel Web Analytics in production via PR #17.

## Why

- **Why we chose it:** The starter already includes `@vercel/analytics` integration (`src/lib/analytics.ts` and `src/app/(site)/layout.tsx`) and the site is already deployed on Vercel, so turning it on required only adding `NEXT_PUBLIC_ANALYTICS=vercel` in `.env.production` (PR #17). Vercel documents a free Hobby tier with 50,000 events/month and no cookies, and our DevTools check on 24 December 2026 confirmed `script.js` and `view` return status `200` on `/pitches/canal-arena`.
- **What this evidence cannot tell us:** A `200` response for `script.js` and `view` only proves page-view requests are sent from the browser. It does not confirm what appears in the Vercel dashboard, which Vercel plan the project currently uses (Hobby vs. Pro), or whether `booking_saved` and `filter_used` are being recorded.

## Consequences

- **Its cost in money and in time:** Minimal setup time (one environment variable in PR #17). Under Vercel's Hobby plan it is free up to 50,000 events/month (with a 3-day grace period before pausing; collection can resume after 7 days). On Pro, developer seats cost $20/month and Web Analytics events cost $0.03 per 1,000 events (subject to the Pro monthly usage credit), with an optional $10/month Web Analytics Plus add-on per team.
- **Who maintains it:** The repository owner is `adriiano21`; the team should confirm which account owns and manages the Vercel project settings during handover.
- **What we give up:** The free Hobby plan keeps only a 1-month reporting window, cannot purchase extra events, and does not include custom events—meaning `booking_saved` and `filter_used` cannot be reported on Hobby (reporting custom events requires Pro or Enterprise, supporting up to 32 properties on Pro and up to 64 on Web Analytics Plus/Enterprise as of 22 December 2026).
- **How we could leave the tool later:** Remove or change `NEXT_PUBLIC_ANALYTICS` in `.env.production` (and in Vercel's environment variable settings, if configured there), then redeploy. Without a value set, `TrackStep.tsx` sends nothing and stores nothing on the user's device, and `<Analytics />` is not rendered. To switch to another tool (for example Plausible), add its branch in `src/lib/analytics.ts` and update `NEXT_PUBLIC_ANALYTICS`.
- **The data it collects about our users, and whether it needs a cookie banner:** According to Vercel's documentation, Web Analytics stores anonymized data for aggregated statistics only (including data points such as event timestamp and URL, with URL redaction available via `beforeSend`) and does not use cookies. Developers must avoid sending sensitive or personal data (such as email addresses) in custom events. Because Web Analytics itself does not use cookies, it avoids cookie-based analytics consent banners on its own, though overall legal compliance depends on the rest of the site.

## Facts read on

| Page | Its link | Read on |
| --- | --- | --- |
| Pricing for Web Analytics \| Vercel Documentation | https://vercel.com/docs/analytics/limits-and-pricing | 24 December 2026 |
| Vercel Hobby Plan \| Vercel Documentation | https://vercel.com/docs/plans/hobby | 24 December 2026 |
| Vercel Web Analytics \| Vercel Documentation | https://vercel.com/docs/analytics | 24 December 2026 |
| Privacy and Compliance \| Vercel Documentation | https://vercel.com/docs/analytics/privacy-policy | 24 December 2026 |
| Web Analytics custom events now support up to 64 properties \| Vercel Changelog | https://vercel.com/changelog/web-analytics-custom-events-now-support-up-to-64-properties | 24 December 2026 |

## Review when

We review this decision when the team needs custom event counts (`booking_saved` or `filter_used`) or more than 1 month of history on a Hobby plan, approaches the 50,000 monthly event limit, or moves the site off Vercel hosting.

