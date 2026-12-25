# Requirements
Written by: jaza360 and adriiano21

What the site must do, written so that someone else can check it. Each requirement expresses a need of
your users, and has a check that passes or fails on the live site. Add a row per requirement.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per requirement. Cover both of your user tasks first, then accessibility,
privacy and speed. The five columns:
- **Id:** R1, R2 and so on. A number is never used again.
- **Requirement:** who can do what, under which condition. It names no product.
- **Serves:** the task or the need behind it, in the words of the user or the organisation, with
  the evidence it rests on, or how you will collect it.
- **Check:** the page, the action and the exact result on the live site, so that another person can
  run the check without asking you.
- **Result:** "passed" with the date you checked it on the live site, or "not yet" with what is
  missing, for example "not yet: not built".

A requirement says what the site must do. Ask of each line: can the same outcome be reached in a
different way? "A user can see which events are full" is a requirement, because a "Full" label and
"0 seats left" both reach it. "A red Full label on the button" is one way of building it.

**Example of one row:** R1. Requirement: a user can reserve one seat at an event that still has
seats, with a name and an e-mail address, and sees a confirmation that says the reservation is
saved. Serves: reserving a seat; the events coordinator needs to know before each event how many
people are coming. Check: on `/events`, open "Meet the author" and reserve a seat with made-up
details: the confirmation says the reservation is saved, and the reservation is listed in `/admin`.
Result: not yet: the reservation is listed in `/admin`, but the confirmation does not say that it
is saved.

</td></tr></table>

| Id | Requirement | Serves | Check | Result |
| --- | --- | --- | --- | --- |
| R1 | An organiser can book an available pitch without an account and receive confirmation of the pitch, date and start time. | The organiser needs to share the pitch, date and start time with the players, as stated in Task 1 of the brief. | On the live site, choose a pitch and a free slot. Book it with made-up details. Check that the confirmation shows the selected pitch, date and start time. | passed 2026-12-23: the live booking reached the confirmation with the selected pitch, date and start time. |
| R2 | A user can check which pitches suit 5-a-side, 7-a-side and 11-a-side games and see available times before entering personal details. | The brief's second task asks organisers to find a pitch for 14 players. | From Home, open the pitch list and identify all three formats. Open a 7-a-side pitch with a free slot. Check that the date and start time are visible before filling in the booking form. | passed 2026-12-25: `/pitches` showed all three formats; Canal Arena showed 7-a-side and an available slot before any personal details were entered. |
| R3 | Only one group can book a pitch for the same time slot. | The club allocates the whole pitch to one group per session, as stated in the brief. | Open the same free slot in two browser windows. Submit the first booking, then submit the second with different test details. Only the first booking should be confirmed, and only one booking should appear for that slot in `/admin`. | passed 2026-12-25: the first booking was confirmed; the second window showed "Fully booked" without confirming another. An editor confirmed exactly one booking was listed in `/admin`, deleted it, and the slot became available again. |
| R4 | Before booking, users can find out why their name and e-mail address are collected. These details stay private after booking. | Organisers need to know who can see their contact details. We will compare the privacy information with what a signed-out user can see. | Open the privacy information from the booking form and check that it explains why the club needs a name and e-mail address. After a test booking, open the confirmation in a private window. Neither the test name nor e-mail address should appear. | passed 2026-12-25: the privacy page says the details are used to manage the test booking. The confirmation opened in Edge InPrivate and showed the pitch, time and place, but not the test name or e-mail address. |
| R5 | Users on a mobile connection can see the main content of the pitch list within three seconds. | Organisers may check availability on their phones. We will measure loading time on the live pitch list. | Run three Lighthouse mobile tests on the live pitch list using default throttling. Record the Largest Contentful Paint for each run. The median must be 3.0 seconds or less. | passed 2026-12-25: mobile Lighthouse LCP was 3,110 ms, 2,235 ms and 2,147 ms; the median was 2,235 ms (2.235 s), within the 3.0 s limit. |
