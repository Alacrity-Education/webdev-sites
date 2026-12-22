# flagsud

Asociația Grup Local Dobrogea Sud (FLAG Dobrogea Sud), Agigea, județul Constanța. Official address: `flagsud.ro`.
No robots.txt (404) and no notice of a move. Checked 22.12.2026.

## Menu: original → here

| Original | Here |
|---|---|
| Prima pagina | `/` |
| Despre FLAG: Prezentare, Organizare, Membri, Legislatie | same four pages |
| Strategie: Strategie FLAG (a PDF) | `/strategia`, a short page with the PDF |
| Strategie: Masuri (guides, annexes, results, extensions together) | `/masuri` (guides and forms), `/apeluri` (all eight calls), `/rezultate` (selected projects and lists) |
| Strategie: Documente Arhivate | `/documente-arhivate` |
| Manuale: nine pages with one download each | one page, `/manuale`; the nine menu entries lead to its sections |
| Media: Comunicate, Evenimente, Anunturi Arhivate, Galeria Foto | same four pages |
| Legaturi, Cont@ct | `/legaturi`, `/contact` |
| Home banner PAP 2021-2027 | `/pap-2021-2027`, first in Strategie, and a section on the home page |
| Home sidebar: news, M1 guide, decision 4/2019, personal data statement | home page, `/comunicate`, `/masuri` |
| Home banner on financial guarantees (2014) | `/anunturi-arhivate` |
| Newsletter form | not repeated: forms cannot be submitted here |

The yellow button leads to `/apeluri`.

## Open placeholders ("De completat")

- selection result, approved text and call calendar for the 2025-2029 strategy
- contracted and completed projects
- names of the vice-president and secretary; the approved ROF
- full current member list
- address and hours at which visitors are received now
- acts for the 2021-2027 programme
- guide and annexes for Măsura 3, version 3; the documents of eleven announcements from 2013-2014

## Where official pages differ

- territory: five localities in the announcement of 30.05.2025 (used), four without Eforie in the presentation, map and 2017-2023 strategy
- members: the convocations of 16.07.2025 list seven, without Comuna Agigea; the members page lists five, with it. Both are shown
- address: str. Bujorului 11 everywhere; the 2025 meetings were called at a provisional seat, str. Nicolae Titulescu 1
- the mobile number 0724 442 851 and the public hours are on `https://flagsud.ro/contact.php`
- hours: 8-16 for the public, 12-20 and 16-20 for staff, on the same page
- fax: 0241 738 178 (used) on the contact page and documents, 0241 738 172 on one page
- session 3: the interim list names SC LMC Impex SRL, the final one "SC Impex Impex SRL", same SMIS code
- session 8, Măsura 2: only the calendar gives its period, without hours

## For the next site

- Calls are `content/calls/*.json`, with a deadline per measure and hour; "Deschis/Închis" is worked out in the browser
  (`src/components/flag/Calls.client.tsx`) and rendered in the HTML for deadlines already past.
- After comparing with the official site again, update `CHECKED` in `src/components/flag/content.ts`.
- Dates and sums of scanned announcements: `pdftoppm -r 150` and `tesseract` find them, then look at the picture; OCR misread one deadline.
- Selection lists are worth reading: they give applicant, project, sum and score, which the original only offers as PDFs.
- `old.madr.ro`, `madr.ro` and `ampeste.ro` answer 403 to scripts. The links are the organisation's own and were not opened.
- To test pages with many linked photos without loading the original site, start the browser with
  `--host-resolver-rules="MAP <host> 127.0.0.1:9"` (a small wrapper script in `BROWSER_PATH`), or fulfil the photos from local copies.
- Give `serve.mjs` a port that is really free and check the page title: 4871 was another site's.
- A results table with five columns hides the sum and the score on phones, even with a scroll shadow. Here `.table--cards`
  turns each row into a small block below 700 px, with `data-label` on the cells.
- Read page 2 of every call announcement: the conditions on eligible projects were there for sessions 6, 7 and 8.
- Let the menu's items fill the bar's height, so that a panel opens below the bar and does not cover the button in it.
