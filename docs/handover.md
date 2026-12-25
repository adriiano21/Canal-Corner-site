# Hand-over
Written by: pablodiazcoppens-dot

Everything the next owner of this site needs. Never write a
password, a secret or a connection string in this file.

## Who owns what

- **Live site:** https://canal-corner-site.vercel.app
- **Repository:** https://github.com/adriiano21/Canal-Corner-site
- **Admin screen:** https://canal-corner-site.vercel.app/admin

| Service | What it holds | Owner (account name, not the password) |
| --- | --- | --- |
| GitHub | the code | `adriiano21` (personal account; gap: must be transferred to the club before the team leaves) |
| Vercel | the live site and its settings | Account owner not confirmed in this file yet (likely a team member's personal account; gap: confirm exact account and plan, Hobby vs. Pro, and transfer to the club) |
| Neon | the database (connected through Vercel) | Connected through the Vercel project above; exact owner account not confirmed yet (gap: confirm account and transfer to the club) |
| Vercel Blob | the images | Connected through the Vercel project above; exact owner account not confirmed yet (gap: confirm account and transfer to the club) |

| Responsibility | Owner (a role) | Who can log in | Last tested |
| --- | --- | --- | --- |
| Content | No role yet (gap: no club editor assigned after the course) | Team members with `/admin` accounts (exact list to be confirmed) | never |
| Access | No role yet (gap: nobody assigned to create or remove editor accounts after handover) | Existing `/admin` administrator account(s) (exact holder to be confirmed) | never |
| Updates | No role yet (gap: no developer assigned for security or dependency updates after handover) | Repository owner (`adriiano21`) and collaborators with merge access | never |
| Monitoring | No role yet (gap: no automated alerts or assigned owner to check uptime and bookings) | Manual checks only by the project team | 24 December 2026 (live checks on `/pitches/canal-arena` DevTools Network returned `200` for `script.js` and `view`, and `/api/course-check?include=team&code=T21-U5EL` returned `"status":"ok"` with 2 bookings) |
| Backup and restore | No role yet (gap: no scheduled backup or documented restore procedure) | Owner of the Neon database connected through Vercel (to be confirmed) | never |
| Ownership | No role yet (gap: code sits on a personal GitHub account and Vercel/Neon/Blob accounts are still under student control) | `adriiano21` on GitHub; Vercel, Neon and Vercel Blob account owner to be confirmed | never |

- **Who edits which content in `/admin`:** Currently the project team handles site content (pages, pitches, time slots and bookings) during the course; no club editor has been assigned yet, and exact `/admin` account permissions should be confirmed during handover.
- **How a new editor gets an account:** An existing administrator creates the editor account inside `/admin` (users book pitches without creating an account, per R1).
- **What needs a developer:** Code changes, new fields or pages, schema changes, database migrations, environment variables (`.env.production` and Vercel settings), switching analytics tools (`src/lib/analytics.ts`), and dependency/security updates.

## Left out, and in which order

1. **Custom analytics event tracking (`booking_saved`, `filter_used`) on a free plan:** as documented in `docs/decisions/analytics.md`, Vercel's free Hobby plan does not include custom events. Without upgrading to Pro/Enterprise or switching tools, the club cannot count completed bookings or filter usage in Vercel Analytics.
2. **Secondary pitch-finding task (R2):** the task has not been checked end to end with a user, keyboard only, or at phone width. The club does not yet know whether users can compare formats and availability without help.
3. **Mobile loading speed verification (R5):** three mobile Lighthouse runs on the live pitch list (target median LCP of 3.0 seconds or less) have not been measured or recorded yet, so the club does not know whether mobile users load the page fast enough.
4. **Concurrent double-booking test (R3) and privacy check (R4):** both remain marked as `not yet` in `docs/requirements.md`. Without running them, the team has not proven under concurrent submission that two groups cannot book the same slot, or verified in a private window that no personal details appear after booking.
5. **Database backup and restore procedure:** no backup copy has been restored on test data. Without a tested restore process, accidental deletion or corruption could permanently lose bookings.
6. **Account transfer and club handover:** the repository lives under `adriiano21` and Vercel/Neon/Blob account ownership is unconfirmed. Without transferring these accounts to the club, the site cannot be maintained once the team leaves.

- **What does not work yet, or could break:**
  - `docs/requirements.md` records R1 as passed; R2–R5 remain `not yet` because their checks have not all been completed. PR #15 also references "requirement R3" for the Opening hours link, which does not match R3 (double-booking prevention) in `docs/requirements.md`.
  - `docs/test-report.md` records Findings 3 and 4 as fixed. Finding 2 (the stale-tab error message) remains unfixed, and the secondary task was not run keyboard-only or at phone width.
  - Vercel Web Analytics custom events (`booking_saved`, `filter_used`) will not record if the Vercel project uses the Hobby plan, and the Vercel Analytics dashboard itself has not been checked directly. On Hobby, collection keeps only 1 month of history and pauses after a 3-day grace period if monthly events exceed 50,000.
  - No restore test, double-booking concurrency test or Lighthouse mobile test has been run.
- **What to do about it:**
  - Confirm with `adriiano21` which account owns Vercel, Neon and Vercel Blob, check the Vercel plan (`Hobby` vs. `Pro`), inspect the Analytics dashboard, and update the owner table above before final handover.
  - Run the missing live checks (R2 pitch finding, R3 double-booking in two windows, R4 private-window privacy check, and 3 mobile Lighthouse runs for R5), then update the documents with the results.
  - Set up a scheduled Neon backup and run one test restore before handing the site to real organisers.

## How you will know it works

- Saved pitch bookings, read in `/admin` (or checked during the course via `/api/course-check?include=team&code=T21-U5EL`). With **0** new bookings over **7** consecutive days after launch, repeat the R1 live booking task on the live site to confirm the form and database still work.
- Analytics and page-load health, checked in DevTools Network on `/pitches/canal-arena` and in the Vercel Analytics dashboard (once access is confirmed). If `script.js` or `view` fails to return HTTP **200**, or if **0** page views appear over **7** days while the site is live, check `.env.production`, Vercel's Analytics setting and recent deployments.
- Mobile load speed (Largest Contentful Paint) on the live pitch list, measured across **3** mobile Lighthouse runs. If the median LCP exceeds **3.0** seconds, investigate images, fonts and scripts before promoting the site further.

How to run, change and deploy the site safely:

- On your own computer: `docs/guides/local-setup.md`.
- Note for this project: `.env.production` enables Vercel Web Analytics (`NEXT_PUBLIC_ANALYTICS=vercel`, added in PR #17). Verify in Vercel's environment variable settings that no conflicting value overrides it.
- A change reaches the live site through `main`. Never use Vercel's "Promote to Production": use Redeploy, and check that the build log shows `MIGRATIONS: verified committed migrations`.
- **How a change goes live:** A change to the code goes live through a branch and a pull request with its preview and its AI note. Its author waits for the starter's checks, reads what they say, and merges it into `main`.
- **How we go back:** To go back to the version before, use **Revert** on the merged pull request on GitHub. It opens a new pull request that undoes the change: merge it like any other, so that its build runs. A revert leaves the database as it is: a migration that has already run stays.

