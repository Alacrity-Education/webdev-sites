# darclee: findings

Liceul de Arte „Hariclea Darclée” Brăila. Checked on 22 December 2026. Existing website: https://darclee.weebly.com

## How this site is put together

- Pages are `content/pages/<slug>.json` with `layout: [{ "blockType": "...", ...props }]`. Eleven blocks, all in `src/blocks/Site/index.tsx`; the fields are the component's props, as plain strings. An unknown `blockType` fails the build.
- The menu tree is in `content/globals/header.json`; `src/Header/getMenu.ts` gives it to the header (`SiteMenu`) and to the footer.
- `src/utilities/noBreak.ts` runs over every block's text: hyphens, "nr. 184", "a IV-a", phone numbers.
- Plain CSS in `src/app/(frontend)/globals.css`; Tailwind is off (`postcss.config.js` has no plugins).
- Photos are linked from the school's website. Changed copies in git: media 1 to 6 (crops, and pictures taken out of the school's own poster PDF), the logo and the share image.
- `public/mark.svg` is the emblem in one colour: the 133 px logo enlarged 16 times, thresholded and traced with `potrace`. Used as a CSS mask in the footer and in the closing band.

## Original menu and where each item went

26 top-level items, eight of them with submenus (up to three levels). Read the tree from the nested
lists in the HTML. The labels were kept and grouped in six dropdowns and Contact.

| Original item | Here |
| --- | --- |
| Prima pagina | `/` |
| CONTACT | `/contact` |
| DESPRE NOI | Liceul: `/despre-noi` |
| IMNUL LICEULUI | Liceul: `/despre-noi#imnul-liceului` |
| ADMITERE | Admitere: `/admitere` |
| BACALAUREAT | Elevi și părinți: `/examene#bacalaureat` |
| EVALUARE NATIONALA | Elevi și părinți: `/examene#evaluare-nationala` |
| CLASA PREGATITOARE | Admitere: `/clasa-pregatitoare` |
| PROIECTE ERASMUS+ | Activități: `/proiecte-erasmus` |
| EXAMENE CAMBRIDGE | Elevi și părinți: `/examene#cambridge` |
| SMARTLAB | Liceul: `/smartlab` |
| PREZENTA IN COMUNITATE | Activități: `/prezenta-in-comunitate` |
| DOCUMENTE | Documente: `/documente`, current documents; the archive is linked |
| TRANSFER ELEVI | Admitere: `/admitere#transfer` |
| OLIMPIADE | Activități: `/rezultate#olimpiade` |
| PARTICIPARI DIVERSE CONCURSURI 2025-2026 | Activități: `/rezultate#concursuri` |
| CONCURSURI SI PROIECTE NATIONALE | Activități: `/concursuri` |
| CONCURSURI, PROIECTE SI SIMPOZIOANE REGIONALE, JUDETENE ŞI INTERJUDEŢENE | Activități: `/concursuri#regionale-judetene` |
| Prevenirea violentei | Elevi și părinți: `/prevenirea-violentei` |
| PROGRAMUL EURO 200 | Elevi și părinți: `/burse#euro-200` |
| BURSE | Elevi și părinți: `/burse` |
| SCOALA ALTFEL | Activități: `/prezenta-in-comunitate#scoala-altfel` |
| MOBILITATE/POSTURI/INSPECTII | Documente: `/posturi` |
| CONCURS PERSONAL | Documente: `/posturi#concurs-personal` |
| ECO PROVOCAREA | Activități: `/prezenta-in-comunitate#eco-provocarea` |
| GALERIE FOTO | Liceul: `/galerie-foto` |

### Submenu items

| Original item | Here |
| --- | --- |
| ADMITERE: Specializări, Coregrafie, Arte plastice, Arhitectură, Muzică, Teatru | "Secții" and its five pages. The originals hold photos or are empty; the photo pages are linked from `/galerie-foto#albume` |
| ADMITERE: Arhitectura, Arta actorului, Arte plastice, Muzica (2025 test notices) | `/admitere`, `/clasele-i-iv-v` |
| PREZENTA IN COMUNITATE: Proiecte europene | `/proiecte-erasmus#etwinning` |
| PREZENTA IN COMUNITATE: Prezenta in comunitate, Participări concursuri/festivaluri | `/prezenta-in-comunitate`, `/rezultate#concursuri` |
| DOCUMENTE: Documente financiare, Declarații avere/interese | `/documente#interes-public`, external |
| TRANSFER ELEVI: Olimpiada de interpretare instrumentală, etapa zonală 2026 | `/rezultate#olimpiade`, external |
| CONCURSURI NATIONALE: five contests | `/concursuri`, one block or row each |
| CONCURSURI REGIONALE: six contests and projects | `/concursuri#xenakis`, `/concursuri#regionale-judetene` |
| CONCURSURI REGIONALE: Noutăți, Smart Lab, Promovare personal auxiliar | `/documente#interes-public`, `/smartlab`, `/posturi#concurs-personal`, external |
| CONCURS PERSONAL: Examen promovare, Îngrijitor, Muncitor | `/posturi#concurs-personal`, external |
| CONCURS PERSONAL: Olimpiada Națională de Coregrafie 2025 | `/rezultate#olimpiade`, external |
| GALERIE FOTO: 1 Decembrie 2021, Valentine's Day 2018, Târgul de mărțișoare | `/galerie-foto#albume`, external |

New: "Secții" with a page for each of the five fields, written from the development plan 2026–2030; "Clasele I, a IV-a și a V-a" and "Pregătiri gratuite", from notices on the home page.

## Open placeholders

- Name of the chief secretary: the post was filled by a contest that ended on 25 November 2026, and the result is published without a name.
- Admission calendar and places for 2027–2028; dates of the free preparation in spring 2027.
- Secretariat hours during term. The published notice has no date and its file name says "holiday".
- Full teacher lists for the five sections; works of the architecture section.
- Whether a choreography class exists at high-school level.
- Anthem lyrics. End date of the works at building B. Street numbers of buildings D and E.
- Up to which grade after-school is free, and its hours.
- Transfer conditions and dates. Scholarship conditions for 2026–2027. Euro 200 dates.
- Baccalaureate, National Evaluation and Cambridge dates for 2027.
- Events and contest dates for 2027. None was announced on 22 December 2026.
- A large version of the logo.

## Where official pages disagree

| Subject | Used here | Also found |
| --- | --- | --- |
| Deputy director | Viorica Ioniță, directors' timetable of 10 September 2026 | Mihaela-Cristina Oprea, contact page and the August 2026 notice |
| Chief secretary | left out, with a placeholder | Roxana Amalia Amza, contact page; the post was announced as vacant in November 2026 |
| Buildings D and E | "Calea Galați", without numbers | D 33 and E 31 in the plan; D 31 and E 33 in the 2026 preparation notice |
| Building C | Panait Istrati 34, plan and SmartLab | 31, a 2025 message |
| Postcode | 810130, contact page | 810048, letterheads |
| Free after-school | both, with a placeholder | prep classes; up to grade II |
| Web address | darclee.weebly.com | darclee.ro in some letterheads; do not link it |
| Piano teacher | left out | "Galina Cojocari" and "Galina Cojocaru" |
| "Ars Nova" theme, grades IX–X | "între pământ și cer", contest page | "între cer și rădăcină", poster |

## For the next site

- The opening title, "Arta dăruiește aripi", is the motto on the school's own 2026–2027 offer poster.
- Check the staff on a contact page against recent personnel contests and dated documents.
- Booklets and schedules of olympiads carry pupils' names. Link the official page, not the file.
- Almost every fact was in a scanned PDF. `pdftoppm -r 90 -png` and reading by eye was the way; `pdftotext` works only on a few.
- `pdfimages -j <poster>.pdf` gives the photographs of a poster at full size, without the layout. The opening picture comes from there. Its black background let a 1083 px photo fill a wide screen.
- Cropping to hands, instruments or masks made it possible to show music, theatre, dance and drawing without recognisable pupils.
- Result lists, admission lists and the prep-class leaflet are not linked file by file. Link the official page instead, so that no names or personal numbers appear here.
- Addresses of the school's files contain Romanian letters: percent-encode them.
