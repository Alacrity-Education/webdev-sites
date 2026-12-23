# palatulcopiilororadea: findings

Source: https://www.palatulcopiilororadea.ro, read on 22 December 2026.

## Original menu

The bar is flat: ACASĂ, ISTORIC, ORAR, DOCUMENTE, STRUCTURI, CONCURSURI, CONTACT. On every page there is also a left column, "Cercuri și activități", with four groups (Domeniul științific, tehnico-aplicativ, cultural-artistic, sportiv-turistic) and a right column, "Ultimele noutăți".

New menu: Cercuri (dropdown: all circles, then the four areas), Istoric, Orar, Documente, Structuri (dropdown: the five clubs), Concursuri, Contact, and the button Înscriere.

| Original | New address |
| --- | --- |
| Acasă | `/` (the logo; "Acasă" in the footer) |
| Left column, 23 circles in four areas | `/cercuri`, `/cercuri/<circle>`, the first dropdown, and the lists on the home page |
| Istoric | `/istoric` |
| Orar (a PDF) | `/orar`, with a link to the PDF |
| Documente, all 13 groups | `/documente`: the newest files, and a link to the official page for the archive |
| Structuri | `/structuri#<town>`; each circle has its own page |
| Concursuri | `/concursuri`, written from the circle pages |
| Contact | `/contact` |
| Ultimele noutăți | the home page and `/noutati` (school year 2026-2027 only; older ones by link) |
| Enrolment news item | `/inscriere` |
| Construcții electronice (Salonta) | not carried over: not in the 2026-2027 offer or timetable |

## Sources used

- Director: Paula Georgiana Pițigoi, from the documents of October 2026.
- Phone: 0259 464 558 first, then 0259 411 548.
- Number of circles: 23 + 21, from the 2026-2027 offer.
- Ages: 5-19 as the usual range, with the Salonta exception (4-18, dance) beside it.
- Teachers: timetable no. 694 of 21 October 2026.
- Dans popular, prof. Negrău: the hours of the timetable.
- Marghita: Grafică, with a note.
- The names of the folk groups are not used.
- Selection notes come from the 2026-2027 posters.

## Questions for the palace

- What is the enrolment period for 2027-2028?
- What is the programme during school holidays?
- What is the phone number of the club in Beiuș?
- What are the director's audience hours?
- What is the address of the Facebook page?
- What are the dates of the 2026-2027 competitions?
- How should the Muzică populară circle (Ștei) be described?
- Can the palace send photos of rooms and activities without recognisable children?

## What to change for what

| To change | Edit |
| --- | --- |
| A circle: teacher, hours, age, text | `content/cercuri.json`. `orar` has five days, each a list of groups |
| Addresses and phones of the clubs | `content/locuri.json` |
| News | `content/noutati.json` |
| Page text and block order | `content/pages/<slug>.json`; the blocks are in `src/blocks/blocuri.tsx` |
| Menu and footer | `content/globals/header.json`, `footer.json` |
| Colours, type | `src/app/globals.css` (plain CSS) |

## For the next site

- **Look at posters and contest rules before linking them.** Where in doubt, link the circle's page instead.
- **CSS layers and `site-menu.css`:** the menu's stylesheet is not in a layer, so `--sm-*` colours set inside `@layer` lose. Set them outside the layers.
- **A dropdown with four titled groups** works better as a grid with one column per group (end of `globals.css`) than with `columns`.
- **Make the desktop menu buttons as tall as the bar** (`min-height` on `.sm-top`). At the default 44 px a panel opens inside a taller bar and covers the lower part of the button beside it; `menu-test.mjs` passes all the same.
- **A timetable PDF is worth typing in as data.** `src/site/Orar.tsx` shows one place, for the week or for one day, with a bar for each group. The choice stays in the address (`?loc=alesd&zi=marti`). To check the typing, add up each teacher's hours: nearly all come to 18 or 20.
- On phones, show the days of a week table with short names in one flowing line, not one line per day: the page is much shorter.
- The logo was traced with `potrace` from the largest published copy, keeping only the gold: `magick logo.gif -fx '(r-b)>0.18?0:1'`. The result is `public/coroana.svg`, used through `<use href>`.
