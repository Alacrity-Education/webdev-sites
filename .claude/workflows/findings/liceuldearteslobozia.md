# liceuldearteslobozia

Prototype for Liceul de Arte „Ionel Perlea” Slobozia (https://www.liceuldearte.ro). Read in December 2026.
Romanian only. 14 pages, plain CSS, own blocks in `src/blocks/arte/`.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Avizier | `/avizier` |
| Utile > Secretariat | `/contact#secretariat` |
| Utile > Istoric, PDI | `/istoric`, `/istoric#pdi` |
| Utile > Clase, Cadre didactice, Personal de conducere | `/cadre-didactice` and its sections |
| Utile > Construcția școlară | `/spatii` |
| Utile > Consiliul de administrație, Comisia CEAC, Plan managerial, Stat de funcții, Regulamente, Orar, Declarații de interese | sections of `/documente`, files linked on the official site |
| Oferta > 2025-2026 … 2017-2018 | `/oferta`; older years are external links in `#ani-anteriori` |
| Examene > Evaluare, Bacalaureat | `/examene` |
| Examene > Admitere | `/admitere` |
| Programe > ArtRobotiX, Soft „Slobozia, un oraș mai frumos” (listed twice), Dans modern, Eco-Școala, LeaF, Ora de net, BE ACTIVE! | sections of `/programe` |
| Programe > „Copilărie virtuală”, „Steluțe de Crăciun”, „Ionel Perlea”, „Trepte spre devenire” | sections of `/concursuri` |
| Acreditare Erasmus > Job shadowing, Mobilități elevi, Cursuri profesori | sections of `/erasmus` |
| Proiecte europene > Mobilități SOS, ACT4ENV, Erasmus Days, European Day of Languages, Made for Europe, eTwinning School Mission, eSafety | sections of `/proiecte-europene` |
| Contact (side column) | `/contact`, the highlighted button |

„Utile” has 14 items, so it has three headed columns; „Programe” has two.
Pages outside the menu: atestat in `/examene`, the Shakespeare festival in `/concursuri`, PROF and Art Smart Vision in `/proiecte-europene`.
Result lists and class lists are linked or left out, never copied.

## Sources used

- Offer 2026-2027: the offer page of 22 May 2026, with a note on the page for grade V.
- Preparatory class: 4 plus one at Bora, from the class lists of 1 September 2026; the note names the enrolment plan of March 2026.
- Art Smart Vision: end date from the notice of June 2026.
- ArtRobotiX: team number from the 2023-2024 certificate.
- Room counts: the page of November 2023.
- Erasmus year IV: applications close on 9 October 2026; no appeal date is shown.

## Questions for the school

- Who is on the board of administration, and which decisions and declarations of interest should be shown?
- What are the timetable, class teachers and managerial plan for 2026-2027?
- What are the exam, admission and aptitude test dates for 2027, and the offer for 2027-2028?
- When is the 2026 Christmas concert, and when are the 2026-2027 editions of the school's contests?
- How many preparatory classes are there, and is architecture offered?
- Which is the date for appeals in Erasmus year IV?
- Can the school continue the history after 2003 and describe the Erasmus activities of year III, the dance groups and the software project?
- What are the street number of the art workshops on Strada Independenței and the address and phone of Școala Gimnazială Bora?
- Can the school send photos of the building, art workshops and festivity hall, and the vector file of the crest?

## For the next site

- Look at posters and certificates before settling for a small logo: the crest comes from a contest poster. Ours is redrawn (`public/sigla.svg`).
- Most figures are in scanned PDFs (PDI, internal evaluation report, county admission brochure).
- `SiteMenu`: `/contact#secretariat` in a group also marked that group on `/contact`, because the highlighted button was not counted as the page's own link. Fixed here by adding `cta` to `whole`; the part on `main` could take the same line.
- `SiteMenu` with headed groups: use `grid-auto-flow: column`, one column per group. A fixed three-column grid left an empty third in the group with two.
- With seven groups the bar needs 1200 px, not 1024: change both breakpoints in `site-menu.css`.
- A word joiner in a tile title such as „Matematică-informatică” pushes it out of narrow tiles. Leave it out of titles in small boxes.
- Keep „a X-a”, „56 de locuri” and „nr. 3” on one line with non-breaking spaces (`nb` in `src/components/arte/ui.tsx`); on phones they broke in the middle.
- Eight photos are linked; four are changed copies (cropped, resized or converted from PDF).
