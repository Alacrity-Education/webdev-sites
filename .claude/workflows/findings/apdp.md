# apdp

Redesign of APDP, Asociația Profesională de Drumuri și Poduri din România, Bucharest (http://apdp.ro).
Read on 22 December 2026. 17 pages in Romanian, 9 in English. Plain CSS, own blocks in `src/blocks/site/blocks.tsx`.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre APDP | `/despre-noi`, first entry of the dropdown |
| Biroul permanent | `/despre-noi/biroul-permanent` |
| Filiale teritoriale | `/despre-noi/filiale-teritoriale` |
| Comitete tehnice | `/despre-noi/comitete-tehnice` |
| Activități | `/activitati`, first entry of the dropdown |
| Pregătire profesională | `/activitati/pregatire-profesionala` (summary, with a link to the full text) |
| Atestare tehnică | `/activitati/atestare-tehnica` |
| Certificare profesională a firmelor din construcții | the same PDF, external |
| Activități curente, noutăți | `/activitati/activitati-curente-noutati` |
| Publicații | `/publicatii`, first entry of the dropdown |
| Revista Drumuri-Poduri | `/publicatii/drumuri-poduri` |
| Transportation Research Record | `/publicatii/transportation-research-record` |
| Contact | `/contact` |
| Politica de confidențialitate (footer) | external link in the footer |
| Rezoluții, Istoric rezoluții (home page) | `/despre-noi/hotarari-si-rezolutii` |
| Congress, magazine, General Assembly, university centres (home page) | home page; the congress also has `/activitati/congres` |
| Invitation to the seminar of 20 April 2026 | in the table of events on `/activitati` |
| Congress sponsors | on the congress website, linked |

New pages, from facts in official documents: `/activitati/congres`, `/activitati/premii`, `/despre-noi/membri`.
The English pages follow the English menu of the original. Awards, training, certification and membership are sections there; long lists stay in Romanian and are marked so.

## Where official pages disagree

- President: Liliana Horga (decision of 12 April 2024, board page, decision of 27 March 2026). The privacy policy and the 2023 subscription form name earlier presidents. The newest is used.
- Programme: the page shows 2025; the 2026 programme is annex 1 of the decision of 27 March 2026. The newest is used.
- Muntenia branch: Vălenii de Munte on the branches page, Bd. Dinicu Golescu 38, Bucharest in the decision of 2024. The branches page is used; the other is mentioned under the list.
- Bucharest branch: Bd. Iuliu Maniu 401A on the branches page, Calea Griviței 148 for certification files. Both are shown where they belong, with a request to check first.
- Congress history: the congress website and the 2026 circular differ on the first two editions and on the closing day of editions XI and XVI. The website is used, with a note.
- Aims: the English page lists other aims than the Romanian one. Both versions here follow the Romanian page.
- Hotel of the 2026 congress: Kronwell in the programme, Cromwell in the decision of 2025. Kronwell is used.

## Placeholders

- Enrolment form, statute, admission conditions. (The fee is published: 120 lei individuals, 60 lei students, decision of 4 April 2025; 2,000 lei per collective unit, budget for 2026.)
- Text of the 2026 congress resolution and number of participants.
- Programme for 2027 and date of the next General Assembly.
- Regulation of the awards.
- Subscription price for 2026 and 2027 (the form gives 324 lei, dated 2023). Magazine issues after 2021.
- Current rules and fees for certification. Current course calendar.
- Telephone numbers of the branches, town of the Dobrogea branch, office hours.

## For the next site

- Before calling a fact missing, read every page and annex of the scanned decisions. `pdftoppm -r 200 -gray` and `tesseract` are enough to search them; the membership fee was found this way.
- Awards, the programme and the election results were only in scanned PDFs: read as pictures.
- Two languages with one shared `Shell.tsx`, route groups `(ro)` and `(en)`, and `global-not-found.tsx`. Each page file has `other`, the address of its pair; the language switch reads all pairs.
- Interface words inside shared blocks come from the small client component `T` (reads the address), so server blocks need no language argument.
- PDF names with brackets are written with `%28` and `%29`, so links in rich text do not break.
- All 13 photos are linked. The emblem is traced from the 100 px copy on the congress website.
- University centres: links go to the universities in Bucharest and Iași and to the faculties in Cluj-Napoca and Timișoara. Confirm the faculty addresses with the association.
- The secretary general's mobile number on the congress website is left out.
