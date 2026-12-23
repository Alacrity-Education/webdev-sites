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

## Questions for the association

- Who is the president? Liliana Horga is shown.
- Which programme applies? The 2026 one (annex 1 of the decision of 27 March 2026) is the newest.
- Which address is right for the Muntenia branch? Vălenii de Munte (branches page) is used; Bd. Dinicu Golescu 38 is mentioned under the list.
- Are Bd. Iuliu Maniu 401A (Bucharest branch) and Calea Griviței 148 (certification files) both right? Both are shown, with a request to check first.
- Dates of the first two congress editions and closing day of editions XI and XVI? The congress website is used, with a note.
- Which aims should the English page list? Both versions here follow the Romanian page.
- Is the hotel of the 2026 congress Kronwell? It is used.
- Enrolment form, statute, admission conditions? (The fee is published: 120 lei individuals, 60 lei students, decision of 4 April 2025; 2,000 lei per collective unit, budget for 2026.)
- Text of the 2026 congress resolution and number of participants?
- Programme for 2027 and date of the next General Assembly?
- Regulation of the awards?
- Subscription price for 2026 and 2027; latest magazine issues?
- Current rules and fees for certification; current course calendar?
- Telephone numbers of the branches, town of the Dobrogea branch, office hours?

## For the next site

- Read every page and annex of the scanned decisions. `pdftoppm -r 200 -gray` and `tesseract` are enough to search them; the membership fee is in one.
- Awards, the programme and the election results are in scanned PDFs: read them as pictures.
- Two languages with one shared `Shell.tsx`, route groups `(ro)` and `(en)`, and `global-not-found.tsx`. Each page file has `other`, the address of its pair; the language switch reads all pairs.
- Interface words inside shared blocks come from the small client component `T` (reads the address), so server blocks need no language argument.
- PDF names with brackets are written with `%28` and `%29`, so links in rich text do not break.
- All 13 photos are linked. The emblem is traced from the 100 px copy on the congress website.
- University centres: links go to the universities in Bucharest and Iași and to the faculties in Cluj-Napoca and Timișoara. Confirm the faculty addresses with the association.
- The secretary general's mobile number on the congress website is left out.
