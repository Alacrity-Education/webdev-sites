# centrulculturalvrancea: Centrul Cultural Vrancea, Focșani

Source: https://www.centrulculturalvrancea.ro/ (Romanian only; the flags are automatic translation). robots.txt allows everyone and closes one upload folder. Checked on 22 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | logo, `/` |
| Despre noi: Istoric, Legislație, Conducere, Organizare, Rapoarte și studii, Programe / Strategii | same group and order: `/istoric`, `/legislatie`, `/conducere`, `/organizare`, `/rapoarte-si-studii`, `/programe-strategii` |
| Despre noi: Școala populară | a group of its own, next to Despre noi: `/scoala-populara-de-arta`, `/inscrieri`, `/experti`, `/mesteri-populari`. Enrolment had no menu item before |
| Manifestări | `/manifestari`, with the same type filters |
| Arhiva media | `/arhiva-media`; the albums are links to the official site |
| Informații publice: nine items | same group, order and labels. Bilanțuri contabile is a section of `/buget`; Declarații de avere și de interese links to the official page |
| Magazin | `/magazin`, which leads to the official shop |
| Contact | `/contact`, the highlighted button |
| Home page and Conducere: the traditional culture department | `/cultura-traditionala`, in Despre noi |
| Footer: terms, personal data, cookies, e-consultare | links to the official pages in the footer |

## Open placeholders

- Upcoming events, the 2027 programme, the next enrolment round.
- Address and directions for Crângul Petrești; visiting hours of Galeriile de Artă; hours for audiences; complaint forms under Law 544/2001.
- Head of the administrative department; teacher of Trompetă / Saxofon; photo and text for Sorin Francu (Arta actorului), who is named only in the announcement of the 2026 preparatory semester.
- Photos and texts for Chiriac Stan, Marian Cucu and Maricel Arcan; a text for Vasile Darie; place and timetable of the village courses.
- Activity reports after 2020; budgets for 2025 and 2026; balance sheets and budget execution after 2022.

## Where official pages disagree

- Enrolment period: the rules of 31 March 2026 say 1–31 July, the July 2026 announcement says 1–15 August. The announcement is shown.
- Classes: the 2026–2027 announcement has seven; the teachers' page also has piano and light-music singing; the rules list more. The announcement is shown, with a note about piano.
- Winter festival: the calendar shows 12–20 December from 16:00; the poster and the text say 12, 18, 19 and 20 December, and 17:00 on the first day. The poster is used.
- „La Muchia Bradului” and „Glasul Buciumului” are planned for September in the annual programme, but their event pages say August. The event pages are used.
- „Graiul Lemnului”: the calendar field says 11 May to 17 August; the page text and the poster say 11–17 May, opening on 13 May at 14:00. The poster is used.
- The 5 March show: the calendar field says 17:00, the text and the poster 18:00. The poster is used.
- „Comoara Vrancei”: the calendar field says 12:00, the updated poster 11:30. The poster is used.
- „Focul Viu” on the poster and in the annual programme, „Focu Viu” in the page title. The first is used.
- The Artists' Union prize of Pavel Terțiu is dated 1970 in two places and 1974 in another, so it is left out.
- The shop answers 10:00–14:00, the institution 8:00–16:00. Each is shown where it applies.

## Useful for the next site

- Read the poster of every event: its dates and hours are more exact than the calendar fields.
- Check whether shop items are in stock, not only their price.
- Built on the plain blocks of `ccdj` (`src/site/`). New here: `people` (portraits, with a marked empty frame), `timeline`, event filters and poster cards, `OpenNow.tsx` (office hours, legal holidays closed).
- WordPress keeps smaller copies at `name-768x<height>.jpg`. They can go in `sizes.small`, so phones load less without any copy in git. Check that each one exists.
- From the teachers' profile pages only the class, studies and portraits were taken.
- Test once with the linked photos blocked: a grid column without `minmax(0, …)` grew wider than the screen when the hero photo did not load.
- An event on separate days needs written dates (`days`), not only a start and an end.
