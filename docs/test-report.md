# Test report
Written by: alejandroarredondoUGENT

What we learned by watching a booking test on Canal Corner. It is read by whoever decides whether
the site can go live, and later by whoever improves it.

## What was tested, and how

- **Task:** "Find a football pitch in Ghent and book an available one-hour slot for your group. Use made-up details."
- **Who took part:** One team member ran the task alone in a private (incognito) browser window; nobody else was watched in this first round.
- **Success:** The tester opens a pitch, chooses a free slot, enters made-up details, presses **Book this slot**, and reaches the confirmation page showing **Booking saved**.
- **Version of the site:** Live site (`https://canal-corner-site.vercel.app/`).
- **Device and browser:** Windows laptop with Google Chrome (incognito window).
- **Place:** Home workspace, Ghent.
- **Date of the test:** 19 December 2026.

## What we saw

| # | Behaviour (what you saw) | Interpretation (what you think it means) | Uncertainty (what you are not sure of) |
| --- | --- | --- | --- |
| 1 | On `/pitches/corner-park`, the booking form asks for a required name and e-mail address and shows a made-up-data notice, but has no link inside the form to `/privacy`. The tester had to scroll down to the footer to check how details are handled. | Users who want to verify privacy rules before pressing **Book this slot** (requirement R4) cannot reach the privacy page directly from the form. | Whether users look for a privacy link inside the form or expect it in the footer; only one self-test was run. |
| 2 | Pressing **Book this slot** on a browser tab left open while a new version of the site was deployed showed `NOT CONFIRMED: We could not reach the server... Check your internet connection and press "Book this slot" again`, while DevTools logged `UnrecognizedActionError: Server Action ... was not found on the server` (HTTP 404). After a hard reload (`Ctrl+Shift+R`), the exact same booking saved cleanly (`id: 2`, `2026-12-19`). | When a deployment changes Server Action IDs while a tab is open, the notice blames the user's internet connection instead of advising them to reload the page. | How often real users keep a booking tab open across a deployment. |
| 3 | On the confirmation page (`/pitches/corner-park/booked?ref=<signed-id>`), the **Your booking** card displays the label **Clinic** next to `Corner Park` instead of **Pitch**. | Template wording left over on the confirmation page conflicts with **Pitch** / **Pitches** used across the rest of the site and can momentarily confuse organisers. | Whether users notice the label mismatch or ignore it once they see **Booking saved** and `Corner Park`. |
| 4 | The header logo displays a bicycle icon, the hero and pitch pages still show workshop/tool images (`clinic-tools`), and the slot card displays `2 places left` for a single football pitch. | Placeholder imagery and `places left` wording do not match booking one entire football pitch for a group. | Whether organisers assume `2 places left` means two teams or two individual spots; only one person tested it. |

## What we changed, and the retest

- **Finding:** 1
- **Fixed or not fixed:** Fixed, because requirement R4 requires users to reach privacy information directly from the booking form before submitting.
- **What we changed:** Added a direct link to `/privacy` inside the **GOOD TO KNOW** notice box above **Book this slot** in `src/components/site/BookingForm.tsx` while keeping the existing made-up-data warning text intact.
- **Pull request:** #13
- **Retest:** After merging PR #13 to `main` and hard-reloading `/pitches/corner-park`, the link `Privacy: see why we ask for a name and e-mail address.` appears directly above **Book this slot** and opens `/privacy`.

- **Finding:** 2
- **Fixed or not fixed:** Not fixed yet. A hard reload resolved the stale-tab error and the test booking saved (`bookings` record `id: 2`); improving the fallback wording in `BookingProblem.tsx` is kept for the next round so PR #13 stayed small and low-risk.
- **What we changed:** No code change in this round.
- **Pull request:** None yet.

- **Finding:** 3
- **Fixed or not fixed:** Fixed.
- **What we changed:** The confirmation page now calls the booking a `Pitch`, matching the rest of the site.
- **Pull request:** #20
- **Retest:** On the live site, a booking for Canal Arena reached `/booked` and showed `Pitch`, the selected pitch, date and start time.

- **Finding:** 4
- **Fixed or not fixed:** Fixed.
- **What we changed:** The site now uses its football-pitch identity and photos, and slot cards say `Available` or `Booked` instead of `2 places left`.
- **Pull request:** #14, #16, #18 and #20
- **Retest:** On the live site, the header shows the Canal Corner mark, pitch pages use football photos, and the time-slot cards show `Available` or `Booked`.

## The release check

- **Date:** 2026-12-23
- **Device and browser:** Windows laptop, Microsoft Edge (mobile width checked in DevTools responsive mode, not a physical phone).
- **Network:** Home Wi-Fi.
- **Repeat primary task with another person (after hand-in 2):** A friend completed the booking from a smartphone and reported via message that it worked without issues; the test booking was deleted in `/admin` afterwards. Session was not observed live, and the friend's phone model, browser, and network were not recorded.
- **What we found with the keyboard only, and at phone width:**
  - **Keyboard-only (primary task — Canal Arena booking):** Completed using `Tab` and `Enter`; focus stayed visible through the booking form and privacy link. The booking reached `/booked` and showed **Pitch** (`Canal Arena`, `Saturday 4 December, 18:30`) instead of **Clinic**. The test booking (`test@example.com`, 4 Dec 2027, 18:30) was deleted in `/admin` afterwards and the slot became available again.
  - **Keyboard-only (secondary task — find a suitable pitch and check availability):** Not run.
  - **Phone width (`390 px`, primary task):** Checked in Edge DevTools responsive mode across `/`, `/pitches`, `/pitches/canal-arena`, and `/contact`, with no horizontal overflow or Console errors reported. The navigation wraps onto two rows. The initial screenshot showed `400 px`; the width was then changed to `390 px`.
  - **Phone width (`390 px`, secondary task):** Not run.
- **What we did not test in this release check:** The secondary task with keyboard or at `390 px`; live observation of the friend's phone test; the friend's phone model, browser and network; a screen reader; and a slow or throttled network.
- **Our decision at the time:** Ready for release with known open items (Finding 2 stale-tab error wording remained unfixed; the second task and friend's device/network details were not verified).

## Additional live checks (2026-12-25)

These checks used made-up test data on the live site.

- **R2 - Find a pitch and check availability:** `/pitches` showed the 5-, 7- and 11-a-side formats. Canal Arena showed 7-a-side and an available slot before any personal details were entered.
- **R3 - Prevent a double booking:** The first test booking reached its confirmation. In a second browser window, trying the same slot showed **Fully booked** and did not confirm another booking. An editor confirmed exactly one booking was listed in `/admin`, deleted it, and the slot then became available again.
- **R4 - Keep booking details private:** The privacy page explained that the name and e-mail address are used to manage the test booking. The first InPrivate attempt showed a blank page body. After a new test booking, its confirmation URL rendered correctly in Edge InPrivate and showed the pitch, time and place, but not `R4 Test User` or `test@example.com`. R4 passed. The test booking was deleted in `/admin` after verification.
- **R5 - Mobile loading speed:** Three Lighthouse 13.6.0 mobile Navigation runs on `/pitches` measured LCPs of **3,110 ms**, **2,235 ms** and **2,147 ms**. The median was **2,235 ms (2.235 s)**, meeting the 3.0-second limit.
- **R2 - Secondary task with keyboard only (self-test):** Starting at Home, `Tab` and `Enter` opened `/pitches`; keyboard navigation then opened Canal Arena. The page showed 7-a-side, one booked slot and one available slot before any personal details were entered. No booking was submitted. This was not an outside-user observation.
- **R2 - Secondary task at phone width (self-test):** At a 390 px CSS viewport on `/pitches/canal-arena`, the navigation wrapped onto two rows, the booking form remained readable, and there was no horizontal overflow. This was a browser viewport check, not a physical phone test.

## Not tested yet

| Not tested | What could go wrong because of it |
| --- | --- |
| A live observation of an outside user doing either task | The friend reported booking success by message, but nobody observed where they hesitated or what they expected; the secondary task has not been tried by an outside user. |
| Screen reader and keyboard-only booking flow on a physical phone | A user relying on a screen reader or using a keyboard on a phone may miss error messages or struggle to see the focus ring. |
| Vercel preview deployment for PR #13 | The PR preview failed because Neon's free plan hit its database branch limit (`neon-aero-plank: Branch limit reached`). All 6 GitHub CI checks passed and Production deploys on `main` use the existing branch, but unused Neon branches should be deleted before future PR previews. |
