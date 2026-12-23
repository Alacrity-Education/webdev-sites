# centrulculturalvrancea: Centrul Cultural Vrancea, Focșani

Source: https://www.centrulculturalvrancea.ro/ (Romanian only). robots.txt allows everyone and closes one upload folder. Checked on 22 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | logo, `/` |
| Despre noi: Istoric, Legislație, Conducere, Organizare, Rapoarte și studii, Programe / Strategii | same group and order: `/istoric`, `/legislatie`, `/conducere`, `/organizare`, `/rapoarte-si-studii`, `/programe-strategii` |
| Despre noi: Școala populară | a group of its own, next to Despre noi: `/scoala-populara-de-arta`, `/inscrieri`, `/experti`, `/mesteri-populari` |
| Manifestări | `/manifestari`, with the same type filters |
| Arhiva media | `/arhiva-media`; the albums are links to the official site |
| Informații publice: nine items | same group, order and labels. Bilanțuri contabile is a section of `/buget`; Declarații de avere și de interese links to the official page |
| Magazin | `/magazin`, which leads to the official shop |
| Contact | `/contact`, the highlighted button |
| Home page and Conducere: the traditional culture department | `/cultura-traditionala`, in Despre noi |
| Footer: terms, personal data, cookies, e-consultare | links to the official pages in the footer |

## Questions for the centre

- Upcoming events, the 2027 programme, the next enrolment round?
- Address and directions for Crângul Petrești; visiting hours of Galeriile de Artă; hours for audiences; complaint forms under Law 544/2001?
- Head of the administrative department; teacher of Trompetă / Saxofon; photo and text for Sorin Francu (Arta actorului)?
- Photos and texts for Chiriac Stan, Marian Cucu and Maricel Arcan; a text for Vasile Darie; place and timetable of the village courses?
- Latest activity reports, budgets, balance sheets and budget execution?
- Is the enrolment period 1–31 July or 1–15 August? The July 2026 announcement is shown.
- Which classes are open? The 2026–2027 announcement is shown, with a note about piano.
- Winter festival: are the dates and hours of the poster right? The poster is used.
- „La Muchia Bradului” and „Glasul Buciumului”: August or September? The event pages (August) are used.
- „Graiul Lemnului”: 11–17 May, opening on 13 May at 14:00, is used, from the poster. Is that right?
- The 5 March show: 17:00 or 18:00? The poster (18:00) is used.
- „Comoara Vrancei”: 11:30 or 12:00? The updated poster (11:30) is used.
- Is it „Focul Viu” or „Focu Viu”? The first is used.
- In which year did Pavel Terțiu receive the Artists' Union prize? It is left out.
- The shop answers 10:00–14:00, the institution 8:00–16:00. Each is shown where it applies.

## Useful for the next site

- Read the poster of every event for its dates and hours.
- Check whether shop items are in stock, not only their price.
- Built on the plain blocks of `ccdj` (`src/site/`). New here: `people` (portraits, with a marked empty frame), `timeline`, event filters and poster cards, `OpenNow.tsx` (office hours, legal holidays closed).
- WordPress keeps smaller copies at `name-768x<height>.jpg`. They can go in `sizes.small`, so phones load less without any copy in git. Check that each one exists.
- From the teachers' profile pages only the class, studies and portraits were taken.
- Test once with the linked photos blocked: a grid column without `minmax(0, …)` grew wider than the screen when the hero photo did not load.
- An event on separate days needs written dates (`days`), not only a start and an end.
