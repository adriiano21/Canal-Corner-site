# Design rationale
Written by: alejandroarredondoUGENT

Why Canal Corner looks and behaves the way it does. It is read by whoever changes the design later,
so they know what each choice protects.

## Sketches

- **Our sketches:** ![Pitch page wireframe at phone width](sketch-pitch-phone.svg) ![Pitch page wireframe at laptop width](sketch-pitch-laptop.svg)
- **What we changed between them:** On a phone (390 px), the pitch summary, the `At a glance` card, the `Facilities` links and the booking form stack in a single column so every control can be tapped without horizontal scrolling. On a laptop (1100 px), `At a glance` moves beside the summary and booking card so the organiser can verify the day, pitch format and location while filling in the form.

## Palette and type

Every colour is defined once as a CSS custom property in `src/app/(site)/globals.css`. Canal Corner
uses a warm chalk background, deep canal-blue text, green and teal accents, and corner-flag orange
for framed offsets. Links and keyboard focus use canal blue. Text stays dark on light backgrounds;
bright accents mark states and frames.

| Colour (its name and value) | What it is used for |
| --- | --- |
| `--color-ink` (`#0b2533`) | Headings, body text, frames and primary button backgrounds |
| `--color-ink-soft` (`#4b6470`) | Secondary text, labels and helper text |
| `--color-canvas` (`#fbfaf6`) | Warm chalk page and card background |
| `--color-line` (`#d3dcd8`) | Dividers and light borders |
| `--color-link` / `--color-focus` (`#0b6e8c`) | Underlined links and the keyboard focus outline (`3px`, offset `3px`) |
| `--color-blue-tint` (`#e5f2f5`) | Informational notice backgrounds |
| `--color-mint` (`#2fbf71`) / `--color-mint-wash` (`#e8f6ec`) | Pitch-green brand accent and light success backgrounds |
| `--color-purple` (`#1d8fa6`) / `--color-purple-wash` (`#e8f5f8`) | Canal-teal accent and light notice backgrounds |
| `--color-coral` (`#ff6b3d`) / `--color-coral-wash` (`#fff0e9`) | Corner-flag orange frame offsets and light error backgrounds |
| `--color-yellow` (`#ffd23f`) / `--color-yellow-wash` (`#fff9e0`) | Floodlight-yellow warning accents and backgrounds |

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| `#0b2533` (ink) | `#fbfaf6` (canvas) | 15.16:1 | WCAG 2.1 relative luminance formula |
| `#fbfaf6` (canvas) | `#0b2533` (primary button) | 15.16:1 | WCAG 2.1 relative luminance formula |
| `#4b6470` (ink-soft) | `#fbfaf6` (canvas) | 5.99:1 | WCAG 2.1 relative luminance formula |
| `#0b6e8c` (link) | `#fbfaf6` (canvas) | 5.55:1 | WCAG 2.1 relative luminance formula |
| `#0b2533` (ink) | `#e8f6ec` (mint-wash) | 14.19:1 | WCAG 2.1 relative luminance formula |
| `#0b2533` (ink) | `#e5f2f5` (blue-tint) | 13.83:1 | WCAG 2.1 relative luminance formula |
| `#0b2533` (ink) | `#fff0e9` (coral-wash) | 14.24:1 | WCAG 2.1 relative luminance formula |
| `#0b2533` (ink) | `#fff9e0` (yellow-wash) | 14.98:1 | WCAG 2.1 relative luminance formula |
| `#0b2533` (ink) | `#e8f5f8` (purple-wash) | 14.21:1 | WCAG 2.1 relative luminance formula |
| `#0b2533` (ink) | `#2fbf71` (pitch green) | 6.64:1 | WCAG 2.1 relative luminance formula |

- **Our fonts and sizes:** `Barlow Condensed` for headings and `Hanken Grotesk` for body text (both under the SIL Open Font Licence and loaded with `next/font` in `layout.tsx`, falling back to system fonts). Body text is `1.0625rem` (line height `1.65`), small text `0.875rem`, and headings use weights `850`–`900` with fluid `clamp()` scaling. Reading line length is capped at `68ch`.
- **Why these colours and fonts fit our users:** Dark text and underlined links remain legible on the warm, light backgrounds. The narrow, heavy scoreboard-style headings, pitch-green logo and solid orange offsets make pitch cards and actions easy to scan.

## Layout at phone and laptop width

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home (`/`) | Single column: header, striped pitch-green hero panel with **Book a football pitch**, featured pitch card and test-data notice. The five menu links wrap onto two rows. | Wide striped hero panel with text on the left and image on the right, followed by the featured pitch card and notice block. |
| Football pitches (`/pitches`) | Single-column stack of pitch cards (`Corner Park`, `Riverside Pitch`, `Canal Arena`) with full-tap-target **Book a slot** buttons. | Centered header banner and vertical list of framed pitch cards with comfortable gutters. |
| Pitch detail (`/pitches/<slug>`) | Single column: breadcrumb, hero panel, **About the pitch**, **At a glance**, **Facilities**, then the booking form. | Two columns below the hero: **About the pitch** and booking card (with **Facilities**) on the left; **At a glance** card pinned on the right. |
| Facility detail (`/facilities/<slug>`) | Single column showing the facility description and links to matching pitches. | Same calm single-reading-column layout capped at `68ch` for readability. |
| About / Contact / Privacy | Single reading column with styled rich-text headings (`h2`–`h4`). | Centered reading column capped at `68ch` (`--container-reading`). |

## The principles we applied

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| **Visibility of system status** (Nielsen #1) | Every slot card shows the exact date, start time and `Available` or `Booked` status; states use words as well as colour (for example `GOOD TO KNOW`, `SAVED`, `NOT CONFIRMED`, `required`, `optional`). | `/pitches/<slug>` under **Choose a time (required)**, notice boxes, and `/pitches/<slug>/booked`. |
| **Error prevention** (Nielsen #5) | Slot choices are radio buttons rather than free text, `Number of players` is constrained (`min: 1`, `max: 40`), server hooks verify capacity (`checkPlaces`), and `requestId` prevents duplicate submissions. | Booking form on `/pitches/<slug>` and `Bookings` collection hooks in `src/collections/Bookings.ts`. |
| **Fitts's Law** | Each time slot is wrapped in a large bordered card around its radio control, and primary actions (**Book a football pitch**, **Book a slot**, **Book this slot**) are generous padded buttons. | `/`, `/pitches` and `/pitches/<slug>`. |
| **Signifiers and colour-independence** | Links are always canal blue (`#0b6e8c`) and underlined; keyboard focus displays a high-contrast `3px` outline; states always pair background tints with clear text labels. | Site-wide rules in `src/app/(site)/globals.css`. |

## Forms and feedback

**Form:** Pitch booking form on `/pitches/<slug>` (saves into `bookings`).

| State | What the user sees |
| --- | --- |
| Empty | Fields clearly mark `(required)` (**Choose a time**, **Your name**, **Your e-mail address**) and `(optional)` (**Number of players**, **Note**). Helper text on **Note** states the 500-character limit. A **GOOD TO KNOW** notice above the button reminds users to enter made-up details only and links directly to `/privacy` (added in PR #13). |
| Pending | After pressing **Book this slot**, the button changes to **Saving your booking…** and is disabled until the server answers. |
| Invalid | The form returns with every typed value kept, moves keyboard focus to the summary box at the top (`BookingProblem`), and displays a message under each invalid field (`FieldError`, linked via `aria-invalid` and `aria-describedby`). |
| Full | If another group takes the last place or the slot is deleted while filling the form, the server hook (`checkPlaces` or `requireExistingRelation`) refuses the booking, clears the chosen slot, and refreshes available slots (for a deleted slot: *"This time slot no longer exists. Choose another time slot."*). |
| Failed | Server errors show *"Your booking was not saved because of a problem on our side. Please try again in a minute."* A lost answer or stale tab after a deploy shows **NOT CONFIRMED** (*"We could not reach the server, so we cannot say whether your booking was saved."*), keeping all typed values and the same `requestId`. |
| Repeated | Each form holds a unique hidden `requestId`; submitting the same form twice returns the first saved booking instead of creating a duplicate record in `bookings`. Reusing a saved form for another time or e-mail shows *"This form already saved a booking. Reload the page to make another booking."* |
| Saved | The browser redirects to `/pitches/<slug>/booked?ref=<signed-id>`, showing **Booking saved** (**SAVED**), the **Your booking** summary card (without showing personal name/e-mail or other bookings), and links **Back to the pitch** and **Home**. The record is stored privately under **Bookings** in `/admin`. |

## What makes it our own

- **What differs from the starter:** We changed the starter's palette and heading font, added the pitch-green corner-flag mark, and adapted the copy, navigation (`Pitches`, `Opening hours`), collection labels (`Pitch` / `Pitches`), pitch photos, slot status labels, and booking confirmation for football in Ghent. The content model adds a `facilities` collection with two-way many-to-many links, `pitchFormat` values for 5-a-side, 7-a-side and 11-a-side, and optional `groupSize` / `Number of players` on bookings. PR #13 added a direct `/privacy` link in the booking form notice.
- **What we kept from the starter, and why it fits our users:** We kept `Hanken Grotesk` for body text, the solid-offset card pattern, a visible `3px` keyboard focus ring, reduced-motion support and the single-page booking form. These keep pitch details and the booking action together and help users read the site on a phone.
