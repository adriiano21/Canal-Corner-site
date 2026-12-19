# Design rationale
Written by: alejandroarredondoUGENT

Why Canal Corner looks and behaves the way it does. It is read by whoever changes the design later,
so they know what each choice protects.

## Sketches

- **Our sketches:** ![Pitch page wireframe at phone width](sketch-pitch-phone.svg) ![Pitch page wireframe at laptop width](sketch-pitch-laptop.svg)
- **What we changed between them:** On a phone (390 px), the pitch summary, the `At a glance` card, the `Facilities` links and the booking form stack in a single column so every control can be tapped without horizontal scrolling. On a laptop (1100 px), `At a glance` moves beside the summary and booking card so the organiser can verify the day, pitch format and location while filling in the form.

## Palette and type

Every colour is defined once as a CSS custom property in `src/app/(site)/globals.css`. Running text
stays navy (`--color-ink`) or soft navy (`--color-ink-soft`) on white or soft wash backgrounds;
bright accents are reserved for framed offsets, focus cues and state marks.

| Colour (its name and value) | What it is used for |
| --- | --- |
| `--color-ink` (`#001c54`) | Primary headings, body text, frames and primary button backgrounds |
| `--color-ink-soft` (`#46597a`) | Secondary metadata, labels and helper text |
| `--color-canvas` (`#ffffff`) | Page background and framed card surface |
| `--color-line` (`#cdd5e4`) | Hairline dividers and light borders |
| `--color-link` / `--color-focus` (`#0d51d7`) | Underlined links and keyboard focus outline (`3px`, offset `3px`) |
| `--color-blue-tint` (`#eaf0fd`) | Info notices (for example the test-data reminder and privacy link above **Book this slot**) |
| `--color-mint` (`#33dfc8`) | Signature brand accent (`--color-brand`), active navigation marker and success indicator |
| `--color-mint-tint` (`#b5ebe4`) | Text selection background |
| `--color-mint-wash` (`#e4fbf8`) | Hero panel background and success message boxes |
| `--color-coral` (`#ff6868`) / `--color-coral-wash` (`#fff0f0`) | Framed card offset on pitch pages and error message boxes |
| `--color-yellow` (`#ffcf11`) / `--color-yellow-wash` (`#fff9df`) | Warning marks and warning message boxes |
| `--color-purple` (`#705bfe`) / `--color-purple-wash` (`#f1eeff`) | Secondary notice badges (e.g. `GOOD TO KNOW`) |

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| `#001c54` (ink) | `#ffffff` (canvas) | 16.23:1 | WCAG 2.1 relative luminance formula |
| `#ffffff` (canvas) | `#001c54` (primary button) | 16.23:1 | WCAG 2.1 relative luminance formula |
| `#46597a` (ink-soft) | `#ffffff` (canvas) | 7.07:1 | WCAG 2.1 relative luminance formula |
| `#0d51d7` (link) | `#ffffff` (canvas) | 6.61:1 | WCAG 2.1 relative luminance formula |
| `#001c54` (ink) | `#e4fbf8` (mint-wash) | 15.03:1 | WCAG 2.1 relative luminance formula |
| `#001c54` (ink) | `#eaf0fd` (blue-tint) | 14.20:1 | WCAG 2.1 relative luminance formula |
| `#001c54` (ink) | `#fff0f0` (coral-wash) | 14.66:1 | WCAG 2.1 relative luminance formula |
| `#001c54` (ink) | `#fff9df` (yellow-wash) | 15.35:1 | WCAG 2.1 relative luminance formula |
| `#001c54` (ink) | `#33dfc8` (mint) | 9.68:1 | WCAG 2.1 relative luminance formula |

- **Our fonts and sizes:** `Hanken Grotesk` (SIL Open Font Licence, loaded via `next/font` in `layout.tsx`, falling back to `system-ui, sans-serif`). Body text is `1.0625rem` (line height `1.65`), small text `0.875rem`, headings use weights `850`–`900` with fluid `clamp()` scaling (`--text-3xl` and `--text-4xl`). Reading line length is capped at `68ch`.
- **Why these colours and fonts fit our users:** Every text pair exceeds WCAG AA (4.5:1 for normal text), which matters when students check pitch availability outdoors on a phone screen in bright light. Solid flat offsets and heavy geometric headings make pitch cards and action buttons easy to scan quickly.

## Layout at phone and laptop width

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home (`/`) | Single column: header, mint hero panel with **Book a football pitch**, featured pitch card and test-data notice. | Wide mint hero panel with text on the left and image on the right, followed by the featured pitch card and notice block. |
| Football pitches (`/pitches`) | Single-column stack of pitch cards (`Corner Park`, `Riverside Pitch`, `Canal Arena`) with full-tap-target **View available slots** buttons. | Centered header banner and clean vertical list of framed pitch cards with comfortable gutters. |
| Pitch detail (`/pitches/<slug>`) | Single column: breadcrumb, hero panel, **About the pitch**, **At a glance**, **Facilities**, then the booking form. | Two columns below the hero: **About the pitch** and booking card (with **Facilities**) on the left; **At a glance** card pinned on the right. |
| Facility detail (`/facilities/<slug>`) | Single column showing the facility description and links to matching pitches. | Same calm single-reading-column layout capped at `68ch` for readability. |
| About / Contact / Privacy | Single reading column with styled rich-text headings (`h2`–`h4`). | Centered reading column capped at `68ch` (`--container-reading`). |

## The principles we applied

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| **Visibility of system status** (Nielsen #1) | Every slot radio card shows the exact date, start time and remaining availability, and states use words as well as colour (for example `GOOD TO KNOW`, `SAVED`, `NOT CONFIRMED`, `required`, `optional`). | `/pitches/<slug>` under **Choose a time (required)**, notice boxes, and `/pitches/<slug>/booked`. |
| **Error prevention** (Nielsen #5) | Slot choices are radio buttons rather than free text, `Number of players` is constrained (`min: 1`, `max: 40`), server hooks verify capacity (`checkPlaces`), and `requestId` prevents duplicate submissions. | Booking form on `/pitches/<slug>` and `Bookings` collection hooks in `src/collections/Bookings.ts`. |
| **Fitts's Law** | Each time slot is wrapped in a large bordered card around its radio control, and primary actions (**Book a football pitch**, **View available slots**, **Book this slot**) are generous padded buttons. | `/`, `/pitches` and `/pitches/<slug>`. |
| **Signifiers and colour-independence** | Links are always both blue (`#0d51d7`) and underlined; keyboard focus displays a high-contrast `3px` outline; states always pair background tints with clear text labels. | Site-wide rules in `src/app/(site)/globals.css`. |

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

- **What differs from the starter:** We adapted the domain copy, navigation (`Pitches`), collection labels (`Pitch` / `Pitches`), content model (`facilities` collection with bidirectional many-to-many links and `/facilities/<slug>` pages, `pitchFormat` with `5-a-side` / `7-a-side` / `11-a-side`, optional `groupSize` / `Number of players` on bookings) and added a direct `/privacy` link in the booking form notice (PR #13) for Ghent student football bookings.
- **What we kept from the starter, and why it fits our users:** We kept the `Hanken Grotesk` typography, high-contrast navy/white/mint palette, solid-offset framed cards, `3px` keyboard focus ring, `prefers-reduced-motion` support and single-page booking form layout, because they meet WCAG AA contrast outdoors on mobile screens and allow organisers to read pitch details and reserve a slot on one page.
