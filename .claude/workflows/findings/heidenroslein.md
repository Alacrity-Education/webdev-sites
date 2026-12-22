# heidenroslein

Redesign of Asociația Heidenröslein, Baia Mare (https://www.heidenroslein.ro). Read on 22 December 2026.
Romanian only, as the original. 17 pages, plain CSS, own blocks in `src/blocks/site/`.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | the logo; also in the footer |
| Raport Activitate | Despre noi > `/raport-activitate`; its introduction is `/despre-noi`, its list of books `/publicatii` |
| SMIS2014:118881 | the group „Proiect Natura 2000” |
| Despre MySMIS 2014: 118881 | `/proiect`, with the areas on `/proiect/arii-protejate` |
| Activități din cadrul proiectului | `/proiect/activitati`; the 34 monthly pages are external links |
| Galerie foto | `/proiect/galerie-foto` |
| Album Foto Pricop-Huta-Certeze; Album Foto Tisa Superioară & Pădurea Ronișoara | sections of the gallery page, with links to the full albums |
| Categorie video | `/proiect/video` |
| Caută videouri, Videouri utilizator | left out: tools of the video plug-in, without content of their own |
| Rezultate preconizate | `/proiect/rezultate-preconizate` |
| Cultural, Educational, Mediu, Social | the same four pages, in the same order; every article is linked |
| (article about form 230) | Social > `/formular-230` |
| Contact | `/contact` |
| Campanii de informare | Proiect Natura 2000 > `/proiect/campanii-de-informare`, with the 11 public meetings |
| (sidebar) Album Foto | link on `/raport-activitate` |

## Where official pages differ

- Address: str. Unirii 12A/95 on the contact page, in the release of 2020 and in the notice of 2023; str. Bilașcu 20/1 on the home page, for the project. The first is used; `/contact` names both.
- Project period: until 31 December 2022 on the project page, closing conference on 12 December 2025. Both are shown.
- Pădurea Ronișoara: RO04 on the project pages, RONPA0590 in the notice of 2023. Both are shown.
- Fund: European Regional Development Fund on the web pages, the release and the article of 2025; Cohesion Fund in the page foot of `Context.pdf`. The first is used.
- Public meetings: some documents name Certeze in the text of another town. Town, hall and date come from the title and the address in each document.
- Many articles from 2016-2018 were uploaded later. The year in the title is used.

## Placeholders

- E-mail for the public, opening hours, IBAN.
- Form 230 for the current year and its deadline (the published one is from 2021).
- Present board and team, present partners, present accreditation and status as custodian.
- End date of the project after 2022, final results, approval of the two management plans.
- Activity reports after 2015, cultural activities after 2018, current social and educational programmes, planned environmental work.
- How volunteers sign up, how to ask for help, where the publications can be read, visiting rules for the forest.

## Notes

- Logo: the AH monogram is redrawn in `public/sigla.svg` from the 299 px logo in the project's PDF files (`pdfimages`). The original vector is needed. The dog rose in `public/maces.svg` is our drawing: the association's name means that flower.
- All 22 pictures are linked. Photos with children, and field photos with GPS coordinates of protected animals, are not used.
- The caption „Arbust cu fructe roșii” is ours; the album gives no species.
- `/raport-activitate` lists every programme of each yearly report from 2010 to 2015; do not shorten one year only, the years are compared.
- `/publicatii` keeps the titles of the report, with the diacritics corrected.
- `SiteMenu` fits seven items from 1024 px.

## For the next site

- Official PDF files often hold a better logo than the website: run `pdfimages -list` on them.
- Take the month of a page from its title, not from its address.
- `crawl.mjs` asks for linked photos three at a time. For a site read at one request per second, run a copy that takes one at a time.
