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
| R1 | 	An organiser can book an available pitch without an account and receive confirmation of the pitch, date and start time. | The organiser needs to tell the players where and when to meet. We will ask two organisers whether the confirmation gives them enough detail.| On the live site, choose a pitch and a free slot. Book it as Alex Test using alex@example.org. Check that the confirmation shows the selected pitch, date and start time. | not yet: live booking test pending |
| R2 | 	A visitor can check which pitches suit 5-a-side, 7-a-side and 11-a-side games and see the available times before entering any personal details. | Organisers need a pitch that fits their group. We will ask two students to find an option for a game with 14 players. | From Home, open the pitch list and identify all three formats. Open a 7-a-side pitch with a free slot. Check that the date and start time are visible before filling in the booking form. | not yet: pitch list and availability check pending |
| R3 | Only one group can book a pitch for the same time slot. | same time slot.	The club allocates the whole pitch to one group per session, as stated in the brief. | Open the same free slot in two browser windows. Submit the first booking, then submit the second with different test details. Only the first booking should be confirmed, and only one reservation should appear for that slot in /admin. | not yet: double-booking test pending |
| R4 | 	Before booking, visitors can find out why their name and email are collected. These details stay private after booking. | Organisers need to know who can see their contact details. We will compare the privacy information with what a signed-out visitor can see. | their contact details. We will compare the privacy information with what a signed-out visitor can see.	Open the privacy information from the booking form and check that it explains why the club needs a name and email. After R1, open the booked pitch in a private window. Neither Alex Test nor alex@example.org should appear. | not yet: privacy check pending |
| R5 | 	Visitors on a mobile connection can see the main content of the pitch list within three seconds. | Organisers may check availability on their phones. We will measure loading time on the live pitch list. | their phones. We will measure loading time on the live pitch list.	Run three Lighthouse mobile tests on the live pitch list using default throttling. Record the Largest Contentful Paint for each run. The median must be 3.0 seconds or less. | not yet: mobile loading time has not been measured |
