# modarom (MODAROM SCM, Brașov)

Built on 22 December 2026 from https://www.modarom.ro (Romanian) and http://en.modarom.ro (English).

## Original menu and where each item went

The original has two rows without dropdowns, four tiles on the home page and a footer that repeats them.

| Original item | Here |
| --- | --- |
| Acasă | `/`, the logo and the footer |
| Creații vestimentare (tile, footer) | `/creatii-vestimentare` |
| Bijuterii (tile, footer) | `/bijuterii` |
| Centru de Modă (menu, tile; two near-identical pages) | `/centru-de-moda` |
| Business Center | `/business-center` |
| Despre Noi: Modarom | Group "Despre noi": `/despre-noi` |
| Despre Noi: Istoric, Portofoliu | `/istoric`, one page for both |
| Despre Noi: Centru de modă | `/centru-de-moda` |
| Galerie Foto (five albums) | Group "Galerie": `/galerie-foto`, a selection per album and a link to each whole album |
| Galerie Video | `/galerie-video` |
| Prezentare de modă, Evenimente (home page) | `/evenimente`, one dated list |
| Contact | `/contact`, the highlighted button |
| Cookies, Confidențialitate (footer) | Footer links to the official pages |
| romana / english | Every page has its pair under `/en/` |

"Galerie" and "Despre noi" became groups to keep the bar at seven items. The newsletter sign-up form is not repeated.

## Open placeholders

- Guide prices, time needed, number of fittings, how to book a first visit.
- Refurbishing work accepted; separate hours of the workshops.
- Offices to let: free areas, price, availability, contact person. Conference room: seats, equipment, rate, larger photos.
- News after December 2019, coming events, holiday hours, the address of the Facebook page.
- Films of the 2012 and 2013 fashion shows.

## Choices

- Opening hours come from the undated contact page, so they always stand beside a request to call first, and nothing says "open now".
- The newest content is the December 2019 newsletter. Everything taken from it carries that date.
- The Modarom trademark: 2004 in the Romanian history, 2003 in the shorter English one. The Romanian page is used and the English history page says so.
- The autumn 2013 show: 19 November on one page, 15 November in the description of the evening. 15 November is used, with a note.
- Certificates from 2003 to 2008 stand only in the history, with a note that none is shown as in force.
- People are named only as the company names them: the designer, the coordinator of the jewelry workshop, one graduate whose collection was made there.
- No caption calls a dress a wedding dress, because the album does not.
- Elitte Maison (textiles made to order) appears only in newsletters, so it is one dated sentence on the clothing page.
- Stones and metals in photos are described by colour only.
- Changed copies in `public/images/`: a white gown turned upright, the shop window and the conference room cropped from the December 2019 newsletter. All other photos are linked.
- `public/logo.svg` is traced from the company's logo. The mark in front of list items is its open ring.

## For the next site

- Album photos can lie on their side: open each one before choosing it. A turned copy counts as a changed copy.
- Album pages hold duplicates under other numbers. Compare the files by eye before filling a grid.
- When a page is written once per language, give each page the address of its pair (`other` in `content/pages/*.json`): the switch and the `hreflang` links both come from it.
