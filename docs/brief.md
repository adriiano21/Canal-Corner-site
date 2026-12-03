# Project brief
Written by: jaza360 and adriiano21

The short description of your site: who it is for and what it does. Its reader has never seen your
site, so write what a stranger needs to understand it. Keep the brief
to one page; the details belong in `docs/requirements.md`.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

## What the site is for

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the promise the site makes as one sentence, in the form given below. The
sentence names no feature and no product. Then describe the organisation or topic the site is about.
Choose a real organisation only if it knows about the project and agrees.

**Example:** Millbrook Library's events help people in the city to reserve a seat at a free event,
so that the library knows before each event how many people are coming. Millbrook Library is a
made-up city library. It runs author talks, a reading group and story hours for children.

</td></tr></table>

- **The promise:** Canal Corner helps groups in Ghent book a football pitch for their next match, so that the club knows which group to expect on each pitch and when.
- **Who runs it:** Team 21 runs the site for Canal Corner, a football club in Ghent.
- **What it offers:** Students, local teams and groups of friends can book pitches for 5-a-side, 7-a-side and 11-a-side football.
- **Real or made up:** Canal Corner is a fictional club created for this course project.

## Its users

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per kind of user. Two or three kinds are enough.

A team fills in the two other tables too: two comparable sites that serve similar users, and the
questions the team cannot answer yet. Working alone, you may delete those two tables.

**Example:** A parent looks for a story hour and reserves two seats, so that the family knows it has
a place. The events coordinator opens the reservations of an event, so that she knows how many chairs
to set out. Not known yet: how many people come without a reservation. We will ask the coordinator to
count them at two events.

</td></tr></table>

| Kind of user | What they come to do | What they have when it is done |
| --- | --- | --- |
| Match organiser | Find a pitch that fits their group and book a time to play. | A confirmed pitch, date and start time to share with the other players. |
| Club coordinator | 	Check which group has booked each pitch and when. | A schedule showing which pitches are booked, by whom and at what time. |

| Comparable site (its address) | Date we looked | One thing we learned from it |
| --- | --- | --- |
| https://www.better.org.uk/leisure-centre/london/barnet/barnet-burnt-oak-leisure-centre/football?utm_source=chatgpt.com | 3 December 2026 | 	The centre lists full-pitch and 5-a-side options. Showing the format helps organisers choose a pitch that fits their group. |
| https://www.sport.vlaanderen/nl/onze-centra/gent/sportclubs-verenigingen/aanvraag-sportaccommodaties/?utm_source=chatgpt.com | 3 December 2026 | The centre distinguishes between one-off and season-long bookings. We should make it clear that each Canal Corner booking covers one session. |

| What we do not know yet | How and when we will find out |
| --- | --- |
| When organising a match, do players look for a particular pitch size or a time everyone can play first? | Before hand-in 2, we will ask two students who organise matches to find a pitch for their next game and note what they check first. |

## The two tasks, ranked

<table width="100%"><tr></tr><tr><td>

**Guidance.** Task 1 is the primary task: the task that must work before anything else. Write each
task as an action, with its type. The four types:
- **Informational:** the user finds and understands something.
- **Transactional:** the user sends something that the site saves, such as a reservation.
- **Application:** the user does ongoing work on information that changes.
- **Platform:** users create content and interact with each other.

Your two tasks have different types, and at least one is transactional. For each task, say what users
lose when it fails. Then say in two or three sentences why task 1 must work first.

**Example:** 1. Reserve a seat at an event (transactional). Outcome: the reservation is saved for an
event that still had a seat, and the user sees an honest confirmation. When it fails, the library
does not know how many people are coming. 2. Find the events of this month that suit you
(informational). Outcome: the user knows the date, the place and the age group of each event. When it
fails, a user can still ask at the library's desk. Reserving must work first, because nothing else
tells the library how many people are coming.

</td></tr></table>

1. **Task 1 (the primary task):** Book a football pitch for a group at an available time.
   - **Type:** Transactional.
   - **Outcome:** The organiser receives confirmation of the pitch, date and start time to share with the players. 
   - **When it fails:** The group may turn up expecting to play and find that another team has booked the same pitch.
2. **Task 2:** Find a pitch that suits the number of players and check when it is available.
   - **Type:** Informational.
   - **Outcome:** The organiser can suggest a 5-a-side, 7-a-side or 11-a-side pitch and an available time to the group.
   - **When it fails:** The organiser has to contact the club to find out which pitches are suitable and when they are free.

**Why task 1 must work first:** The club relies on saved bookings to know which group has each pitch. Once a booking is confirmed, the club can take that slot off the list of available times and the organiser can tell the players when to turn up.

## Constraints

<table width="100%"><tr></tr><tr><td>

**Guidance.** A constraint must hold whatever is built. The first three lines below are the
project's own limits: keep them. In the last line, add what the organisation can and cannot do, in
people, time and budget. If you have nothing to add, write "None".

**Example:** Millbrook Library has one events coordinator and no budget for paid software this year.

</td></tr></table>

- Test data only: made-up names, e-mail addresses and bookings, never real personal data.
- No payments.
- Free plans only.
- The five members of Team 21 must build and test the site within the time available for the course project.
## Not in this version

<table width="100%"><tr></tr><tr><td>

**Guidance.** List what you decided to leave out, so that nobody mistakes it for something
forgotten. Give each item its reason, and the condition under which you would look at it again. Two
or three rows are usual.

**Example:** No waiting list for full events: we found no need for one yet. We look at it again if
events are full more than a week before they take place.

</td></tr></table>

| Left out | Why | We look at it again when |
| --- | --- | --- |
| Recurring pitch bookings | Each booking covers a single match. | Teams start booking the same pitch and time every week and ask to reserve several weeks at once. |
| Individual player sign-ups | One organiser books the whole pitch and arranges the game with the group. | Organisers ask for a way to fill spare places when they are short of players. |
