# heidenroslein

Prototype for Asociația Heidenröslein, Baia Mare (https://www.heidenroslein.ro). Read on 22 December 2026.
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

## Sources used

- Address: str. Unirii 12A/95; `/contact` also names str. Bilașcu 20/1, for the project.
- `/proiect` shows the project period until 31 December 2022 and the closing conference of 12 December 2025.
- Pădurea Ronișoara: the pages show the codes RO04 and RONPA0590, each as in its source.
- Fund: European Regional Development Fund.
- Public meetings: town, hall and date come from the title and the address in each document.
- Articles are dated by the year in the title.

## Questions for the association

- Which e-mail for the public, opening hours and IBAN should the site give?
- Which form 230 and deadline apply this year?
- Who is on the board and in the team now, who are the partners, and what are the accreditation and custodian status?
- Which address is current, and which code and fund should the project pages name?
- What is the end date of the project, what are its final results, and are the two management plans approved?
- Which activity reports and cultural activities should the site show, which social and educational programmes run now, and what environmental work is planned?
- How do volunteers sign up, how does one ask for help, where can the publications be read, and which visiting rules apply to the forest?
- Can the association send the logo as a vector file?

## Notes

- Logo: the AH monogram is redrawn in `public/sigla.svg` from the 299 px logo in the project's PDF files (`pdfimages`). The dog rose in `public/maces.svg` is our drawing: the association's name means that flower.
- All 22 pictures are linked. Photos with children and field photos of animals are not used.
- The caption „Arbust cu fructe roșii” is ours.
- `/raport-activitate` lists every programme of each yearly report from 2010 to 2015; do not shorten one year only, the years are compared.
- `/publicatii` keeps the titles of the report.
- `SiteMenu` fits seven items from 1024 px.

## For the next site

- Official PDF files can hold a large logo: run `pdfimages -list` on them.
- Take the month of a page from its title, not from its address.
- `crawl.mjs` asks for linked photos three at a time. For a site read at one request per second, run a copy that takes one at a time.
