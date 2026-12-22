# liceuldearteslobozia

Redesign of Liceul de Arte „Ionel Perlea” Slobozia (https://www.liceuldearte.ro). Read in December 2026.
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
Result lists and class lists carry pupils' names: linked or left out, never copied.

## Where official pages disagree

- The offer page titled 2025-2026 is dated 22 May 2026 and its grade IX places match the county brochure for 2026-2027. Used as 2026-2027, with a note on the page for grade V.
- Preparatory class: that page gives 4 classes, the enrolment plan of March 2026 gives 3 plus one at Bora. The class lists of 1 September 2026 have five classes, A to E, so 4 plus one is used and the note names the plan.
- Architecture appears in older offers and has no places in the 2026 plan.
- Art Smart Vision ends on 31.01.2025 in the 2023 notice and on 31.12.2025 in the notice of June 2026. The newer one is used.
- ArtRobotiX: team RO 145 in older texts, 19059 on the 2023-2024 certificate. The newer one is used.
- Room counts differ between the PDI of 2022 and the page of November 2023. The page is used.
- Erasmus year IV: applications close on 9 October 2026, but appeals are dated 5 October. The appeal date is left out.

## Placeholders

- Board of administration: members and decisions. Declarations of interest.
- Timetable, class teachers and managerial plan for 2026-2027.
- Exam, admission and aptitude test dates for 2027. Offer for 2027-2028.
- Christmas concert 2026 date; 2026-2027 editions of the school's contests.
- History after 2003. Erasmus activities of year III. Current dance groups. Description of the software project.
- Street number of the art workshops on Strada Independenței; address and phone of Școala Gimnazială Bora.
- Current photos of the building, art workshops and festivity hall. Original vector file of the crest.

## For the next site

- The crest was legible only on a contest poster. Look at posters and certificates before settling for a small logo. Ours is redrawn (`public/sigla.svg`).
- Most figures were in scanned PDFs (PDI, internal evaluation report, county admission brochure), not on pages.
- `SiteMenu`: `/contact#secretariat` in a group also marked that group on `/contact`, because the highlighted button was not counted as the page's own link. Fixed here by adding `cta` to `whole`; the part on `main` could take the same line.
- `SiteMenu` with headed groups: use `grid-auto-flow: column`, one column per group. A fixed three-column grid left an empty third in the group with two.
- With seven groups the bar needs 1200 px, not 1024: change both breakpoints in `site-menu.css`.
- A word joiner in a tile title such as „Matematică-informatică” pushes it out of narrow tiles. Leave it out of titles in small boxes.
- Keep „a X-a”, „56 de locuri” and „nr. 3” on one line with non-breaking spaces (`nb` in `src/components/arte/ui.tsx`); on phones they broke in the middle.
- Eight photos are linked; four are changed copies (cropped, resized or converted from PDF).
