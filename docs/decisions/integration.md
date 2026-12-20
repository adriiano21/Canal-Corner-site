# Decision: an integration

Whether the site connects to another service, and to which. Its reader comes later, with one
question: can I change this, and what happens if I do?

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

## The question

- **The question:** Should we add an embedded map on the Contact page, and from which service?
- **The need or requirement behind it:** Visitors need to see where the location is on `/contact`, with a privacy note for the integration.

## Options considered

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No integration | Only text and e-mail on `/contact`; users must open another app for directions. | Free; no third-party data transfer. |
| Map (OpenStreetMap) | Embedded map (`<iframe>`) on `/contact` plus a direct link fallback. | Free public embed/tile service; no account or API key needed. |

## The decision

- **We chose:** OpenStreetMap embedded map on `/contact` with a direct link fallback.
- **What we installed, and where its settings are:** No extra package; embed in `src/app/(site)/contact/page.tsx`, contact details in `/admin` -> Globals -> Site facts, privacy disclosure in `/admin` -> Pages -> Privacy.
- **How we checked that it does what we expected:** Checked `/contact` and `/privacy` in the browser.
- **Who took part in the decision:** meryfc232.

## Why

- **Why we chose it:** Needs no API key, account, or paid plan, and keeps a fallback link if the frame cannot load.
- **What this evidence cannot tell us:** Actual visitor interaction rates or peak tile load behavior.

## Consequences

- **The accounts it needs, and its cost in money and in time:** No account required; free.
- **Who maintains it:** Team maintaining `/contact` and `/admin`.
- **What we give up:** Custom commercial map styling or SLA guarantees.
- **How we could leave the service later:** Remove the `<iframe>` in `src/app/(site)/contact/page.tsx`, keep/adjust the link, and update `/privacy`.
- **The personal data that leaves our site, and whether it needs a cookie banner:** When the map loads, the visitor's IP address reaches `openstreetmap.org` (documented on `/privacy`).
- **What happens to our site when the service is down:** The rest of `/contact` stays visible and the fallback link remains available.

## Facts read on

| Page | Its link | Read on |
| --- | --- | --- |
| OpenStreetMap | https://www.openstreetmap.org/ | 20 December 2026 |

## Review when

When the location changes or the map stops loading.