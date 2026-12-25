# Content and structure
Written by: alejandroarredondoUGENT

What content Canal Corner holds and how it is organised. It is read by everyone who adds a page or a
field, so the site keeps one structure.

The collection the transactional task saves into is named in `src/course-check.config.ts`:
`bookings`, with `nameField: 'name'`.

## Content inventory

| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Pitch name, summary, opening day and hours | Which pitch is this, and when does it operate? | Club schedule stored in `/admin` → Pitches | Club coordinator (content editor) | Home (`/`), Pitches (`/pitches`), Pitch detail (`/pitches/<slug>`) | written |
| Pitch format (5-a-side, 7-a-side, 11-a-side) | Does this pitch fit the number of players in my group? | Club pitch specifications in `/admin` → Pitches | Club coordinator (content editor) | Pitch detail (`/pitches/<slug>`) | written |
| Facilities (e.g. Floodlights, Changing rooms) | What amenities does the pitch have? | Club inventory in `/admin` → Facilities | Club coordinator (content editor) | Pitch detail (`/pitches/<slug>`), Facility detail (`/facilities/<slug>`) | written |
| Bookable time slots and remaining capacity | Which one-hour slots are available right now? | Live slot schedule in `/admin` → Time Slots (stored in UTC, shown in Brussels time) | Club coordinator (content editor) | Pitch detail (`/pitches/<slug>`) | written |
| Test bookings (organiser name, e-mail, players, note) | Is the slot reserved for my group, and who booked each slot? | Submitted through the booking form and stored in `/admin` → Bookings (editors only) | Match organiser submits; club coordinator reads in `/admin` | Confirmation page (`/pitches/<slug>/booked`, signed link, never lists other bookings); `/admin` → Bookings | written |
| Club info, contact details and privacy notice | Who runs the site, how do I get in touch, and how is my data handled? | Club pages in `/admin` → Pages and `Site facts` | Releases and content editor | About (`/about`), Contact (`/contact`), Privacy (`/privacy`) | written |

## Content model

The site stores four domain collections (plus Payload's built-in `users`, `media`, `pages`,
`members` and `throttle`, which do not count toward the four). The pitch collection keeps the
internal slug `clinics` with admin labels `Pitch` / `Pitches` to preserve database migrations and
course-check compatibility.

| Collection | Its fields |
| --- | --- |
| **Pitches** (slug: `clinics`) | `name` (text, required), `slug` (text, unique, required), `day` (select: Monday–Sunday, required), `startTime` (text, 24h, required), `endTime` (text, 24h, required), `summary` (textarea, required), `facilities` (relationship → `facilities`, `hasMany: true`), `pitchFormat` (select: `5-a-side`, `7-a-side`, `11-a-side`), `timeSlots` (join on `timeSlots.clinic`). |
| **Facilities** (slug: `facilities`) | `name` (text, required), `slug` (text, unique, required), `description` (textarea), `pitches` (join on `clinics.facilities`). |
| **Time Slots** (slug: `timeSlots`) | `clinic` (relationship → `clinics`, required), `startsAt` (date and time, UTC, required), `places` (number, integer ≥ 1, required, default `2`), `label` (virtual Brussels time for `/admin`), `bookings` (join on `bookings.timeSlot`, editors only). |
| **Bookings** (slug: `bookings`) | `timeSlot` (relationship → `timeSlots`, required), `name` (text, required), `email` (email, required), `note` (textarea, optional), `groupSize` (`Number of players`, number 1–40, optional), `member` (relationship → `members`, hidden while members' area is off), `requestId` (text, unique, read-only, prevents duplicate saves). |

| Relation between | One-to-many or many-to-many |
| --- | --- |
| Pitches (`clinics`) and Time Slots (`timeSlots`) | One-to-many (`timeSlots.clinic` holds the link; `clinics.timeSlots` is the join) |
| Time Slots (`timeSlots`) and Bookings (`bookings`) | One-to-many (`bookings.timeSlot` holds the link; `timeSlots.bookings` is the join, hidden from non-editors) |
| Pitches (`clinics`) and Facilities (`facilities`) | Many-to-many (`clinics.facilities` has `hasMany: true`; `facilities.pitches` is the reverse join) |

- **Our many-to-many:** `clinics` (Pitches) and `facilities` (Facilities). From the pitch side, `/pitches/<slug>` lists the facilities linked to that pitch (for example, `Floodlights` and `Changing rooms` on `/pitches/corner-park`). From the facility side, `/facilities/<slug>` lists the description of that facility and the pitches that include it.
- **Our drawing:** ![Our content model](content-model.svg)

## Sitemap

Seven public pages are reachable from the home page through links (each dynamic record template counts
once). The optional `/account` route stays disabled while `MEMBERS_AREA` is off.

| Page | Address | Its job | Leads to |
| --- | --- | --- | --- |
| Home | `/` | Introduces Canal Corner, highlights a featured pitch and explains test-only booking rules. | `/pitches`, `/opening-hours`, `/pitches/<slug>`, `/about`, `/contact`, `/privacy` |
| Football pitches | `/pitches` | Lists all available pitches (`Corner Park`, `Riverside Pitch`, `Canal Arena`) with day, hours and summary. | `/pitches/<slug>` |
| Pitch detail and booking | `/pitches/<slug>` | Shows pitch details (`At a glance`: when, pitch format, place), linked facilities, available time slots and the booking form (including a link to `/privacy`). | `/pitches`, `/facilities/<slug>`, `/privacy`, `/pitches/<slug>/booked?ref=<signed-id>` |
| Facility detail | `/facilities/<slug>` | Shows one facility's description and links back to every pitch offering it. | `/pitches/<slug>` |
| About | `/about` | Explains the fictional club and the course project. | Home, `/pitches`, `/contact`, `/privacy` |
| Contact | `/contact` | Shows how to reach the club for questions. | Home, `/pitches`, `/about`, `/privacy` |
| Opening hours | `/opening-hours` | Gives the club's opening hours. | Home, `/pitches`, `/contact` |

| Page that does not count | Address |
| --- | --- |
| The confirmation page | `/pitches/<slug>/booked` (opened after submitting **Book this slot** with a signed `?ref=` query) |
| The privacy page | `/privacy` |
| The not-found page | `not-found.tsx` (shown for any address that does not exist on the site) |

## Navigation labels

- **The words in our main menu:** `Home`, `Pitches`, `Opening hours`, `About`, `Contact` (footer under `MORE`: `About`, `Contact`, `Opening hours`, `Privacy`).
- **Why users will understand these words:** Players looking for a match call them "pitches", not "clinics" or "venues". At phone width the five links wrap onto two visible rows. `Privacy` is available in the footer and directly inside the booking form notice.

## Each user task, step by step

**Task 1 (primary, transactional):** Book a football pitch for a group at an available time.

1. On the home page (`/`), choose **Book a football pitch** (or **Pitches** in the main menu).
2. On `/pitches`, select a pitch (for example **Corner Park**) by choosing **Book a slot**.
3. On `/pitches/corner-park`, scroll to **Book a time slot** and select an available slot under **Choose a time (required)** (for example **Saturday 26 December, 10:00**).
4. Fill in **Your name (required)** and **Your e-mail address (required)** using made-up test details, optionally fill in **Number of players (optional)** and **Note (optional)**, and choose **Book this slot**.
5. The browser opens `/pitches/corner-park/booked?ref=<signed-id>`, displaying **Booking saved** (**SAVED**) and the **Your booking** summary without listing other bookings; the record appears under **Bookings** in `/admin`.

**Task 2 (secondary, informational):** Find a pitch that suits the number of players and check when it is available.

1. On the home page (`/`), choose **Pitches** in the main menu (or **Book a football pitch**).
2. On `/pitches`, read the summary and schedule of each pitch card (`Corner Park`, `Riverside Pitch`, `Canal Arena`).
3. Choose **Book a slot** on a pitch (for example **Corner Park**).
4. On `/pitches/corner-park`, read **At a glance** (**When**, **Pitch format**, **Place**), the **Facilities** links (`Floodlights`, `Changing rooms`), and the list of available times under **Choose a time (required)** without entering any personal details.
