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
2. **Secondary task with an outside user:** the R2 live check passed on 25 December 2026, but no outside user has been observed doing this task, using only a keyboard, or at phone width. The team does not know where a user might hesitate.
3. **Simultaneous booking race:** the two-window test passed when the second booking was submitted after the first, but simultaneous requests were not tested.
4. **Private-window privacy check (R4):** the privacy explanation was checked, but the confirmation page body was blank in Edge InPrivate. The team could not verify that booking details stay hidden, so R4 remains `not yet`.
5. **Database backup and restore procedure:** no backup copy has been restored on test data. Without a tested restore process, accidental deletion or corruption could permanently lose bookings.
6. **Account transfer and club handover:** the repository lives under `adriiano21` and Vercel/Neon/Blob account ownership is unconfirmed. Without transferring these accounts to the club, the site cannot be maintained once the team leaves.

- **What does not work yet, or could break:**
  - `docs/requirements.md` records R1, R2, R3 and R5 as passed; R4 remains `not yet`. PR #15 also references "requirement R3" for the Opening hours link, which does not match R3 (double-booking prevention) in `docs/requirements.md`.
  - `docs/test-report.md` records Findings 3 and 4 as fixed. Finding 2 (the stale-tab error message) remains unfixed, and the secondary task has not been observed with an outside user, keyboard-only or at phone width.
  - Vercel Web Analytics custom events (`booking_saved`, `filter_used`) will not record if the Vercel project uses the Hobby plan, and the Vercel Analytics dashboard itself has not been checked directly. On Hobby, collection keeps only 1 month of history and pauses after a 3-day grace period if monthly events exceed 50,000.
  - No database restore test has been run. The prescribed sequential double-booking test passed, but a simultaneous booking race was not tested. R4 still needs a private-window check that can show the confirmation page contents.
- **What to do about it:**
  - Confirm with `adriiano21` which account owns Vercel, Neon and Vercel Blob, check the Vercel plan (`Hobby` vs. `Pro`), inspect the Analytics dashboard, and update the owner table above before final handover.
  - Complete R4 in a private window where the confirmation page renders, and observe an outside user doing the secondary task. Repeat the secondary task with a keyboard and at phone width.
  - Set up a scheduled Neon backup and run one test restore before handing the site to real organisers.

## How you will know it works

- Saved pitch bookings, read in `/admin` (or checked during the course via `/api/course-check?include=team&code=T21-U5EL`). With **0** new bookings over **7** consecutive days after launch, repeat the R1 live booking task on the live site to confirm the form and database still work.
- Analytics and page-load health, checked in DevTools Network on `/pitches/canal-arena` and in the Vercel Analytics dashboard (once access is confirmed). If `script.js` or `view` fails to return HTTP **200**, or if **0** page views appear over **7** days while the site is live, check `.env.production`, Vercel's Analytics setting and recent deployments.
- Mobile load speed (Largest Contentful Paint) on the live pitch list, measured across **3** mobile Lighthouse runs. The 25 December 2026 median was **2.235 seconds**. If a later three-run median exceeds **3.0** seconds, investigate images, fonts and scripts before promoting the site further.

How to run, change and deploy the site safely:

- On your own computer: `docs/guides/local-setup.md`.
- Note for this project: `.env.production` enables Vercel Web Analytics (`NEXT_PUBLIC_ANALYTICS=vercel`, added in PR #17). Verify in Vercel's environment variable settings that no conflicting value overrides it.
- A change reaches the live site through `main`. Never use Vercel's "Promote to Production": use Redeploy, and check that the build log shows `MIGRATIONS: verified committed migrations`.
- **How a change goes live:** A change to the code goes live through a branch and a pull request with its preview and its AI note. Its author waits for the starter's checks, reads what they say, and merges it into `main`.
- **How we go back:** To go back to the version before, use **Revert** on the merged pull request on GitHub. It opens a new pull request that undoes the change: merge it like any other, so that its build runs. A revert leaves the database as it is: a migration that has already run stays.

