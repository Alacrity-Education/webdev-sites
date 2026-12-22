# aschiuta: Grădinița Așchiuță, Pitești

Source: https://www.gradinitaaschiuta.ro/, read on 22 December 2026. `robots.txt` allows reading (only `/wp-admin/`
is closed). There is no terms page (the footer has a general copyright line) and no notice of a new website. One language: Romanian.

## Original menu and where each item went

The menu is flat, so there are no dropdowns here either. Labels and order are kept.

| Original | Here |
| --- | --- |
| Home | logo, and "Acasă" in the footer |
| Despre noi | `/despre-noi` |
| Beneficii | `/beneficii` |
| Afterschool | `/afterschool` |
| Program | `/program` |
| Misiune | `/misiune` |
| Galerie foto | `/galerie-foto`, with a link to the official gallery |
| Contact | `/contact` |

The enrolment buttons of the original lead to its contact page; here they lead to `/contact` and to the phone.
The pop-up contact form is not copied.

## Dates of the facts

WordPress gives the last change of each page (`/wp-json/wp/v2/pages?_fields=slug,modified`): Despre noi, Beneficii,
Afterschool, Program and Misiune 17.09.2019, Contact 17.02.2020, Galerie foto 26.02.2020, Home 02.11.2021.
Home repeats the same hours as Program. Every page names its source and date; hours come with a request to phone first.

- The founding year (2008) is used, not an anniversary, so the text does not age.
- English is an "included optional" on Beneficii, "optional" in the short programme and a plain activity in the long one. Each page keeps its own wording.
- "7/+14 zile din luna august" is quoted as published, with advice to phone.
- A staff health notice for the school year 2021-2022 is not carried over.

## Pictures

- Every gallery photo shows children. Only the top of one is used: a stage decoration with a paper sun and a rainbow, with nobody in it.
  The crop was checked at full size before the first commit. The gallery shows this one picture and asks for more;
  with two or more pictures it becomes a grid that opens them larger.
- The logo carries the name in white under the circle. Only the circle is used; the name is set as text.
- The sun on the pages is the outline of that paper sun (`public/soare.svg`).

## Open placeholders

Fees (kindergarten, clubs, transport, afterschool), weekly menu, opening days, holiday programme, afterschool hours, ages and groups,
number of places, enrolment documents, visiting hours, names of the teachers, photos of the building, rooms and yard without children.

## For the next site

- The code (`src/`) comes from `cabanarepas`. New blocks: `days` (daily programmes side by side) and `quote`.
- For kindergartens and schools, plan for a gallery in which no photo can be used. Look at the upper part of stage and classroom photos: decorations often hang above the heads.
- Andika has ș and ț, clear digits and was drawn for beginning readers: a good single font for a kindergarten.
- A long e-mail address in a row of four contact columns needs the widest column. `Email` in `ui.tsx` lets it break only before the @.
