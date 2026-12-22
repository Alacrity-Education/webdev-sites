# bricodomo

Redesign prototype for BricoDomo (BRICODOMO SRL), building materials, Drobeta-Turnu Severin, Mehedinți county.
Source: https://www.bricodomo.ro/ (Romanian, read on 22 December 2026).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Prima pagina | `/` |
| Despre noi | `/despre-noi` |
| Servicii | `/servicii` |
| Side list "Materiale de constructii" (11 entries) | Dropdown "Materiale de construcții", same order, with `/materiale` first |
| – Zidarie, with BCA Ytong, BCA Elpreco, Porotherm and their subpages | `/materiale/zidarie`, `/materiale/zidarie/bca-ytong`, `/materiale/zidarie/porotherm` |
| – Acoperisuri, Termoizolatii, Hidroizolatii, Mortare, Vopsele | One page each; their brand entries are rows on that page |
| – Otel-beton, Gipscarton, OSB, Etansanti, Scule | Rows with their own address on `/materiale` (`#otel-beton`, `#gipscarton`, ...), because the source gives only the category name |
| Galerie foto (two albums) | `/galerie-foto`, two sections |
| Contact | `/contact` |
| Box "Depozite" and "Program de lucru" | Home page, contact page, footer |
| Box "Oferte promotionale" | Placeholder on `/materiale`: no offer is published |
| Search | Left out: 14 pages, all in the menu |

## Open placeholders

- Prices and offers.
- Delivery area, cost and times.
- Sunday and holiday hours. The published hours have no date and are not split by depot, so the site asks visitors to phone first.
- Tax code, trade register number, payment methods.
- Assortment for steel, gypsum board, OSB, sealants and tools; whether parquet is sold ("Parchet si OSB" is only a page title).

## Sources and choices

- Quantities per square metre and per pallet come from the two producer documents the company publishes: Xella Ytong "Date tehnice", edition 1/2011, and the Wienerberger Porotherm catalogue, May 2011. Both are dated on the page.
- For Porotherm, the company's page and the catalogue give different thermal and acoustic values. The site says so and shows neither.
- Dates of the opening (16 June 2011) and of the Baumit presentation (25 March 2013) stand on the album pages, not on the gallery page.
- Boulevard or street "Nicolae Iorga": the site uses "B-dul", the form in the company's side list and footer.
- The VELUX sentence ("de peste 15 ani distribuitor autorizat") is quoted, with the remark that it has no date.
- The list of producers is undated and is presented that way.

## Notes for the next site

- Read each album page, not only the gallery index: the dates of the photos were there.
- Look inside linked producer documents. Here they held a full table that the web page has only in part.
- The photos are 800 x 600, so they stand beside text and never across the page.
- The logo is redrawn: the mark as geometry, the letters fitted to the published picture. The bracket of the mark frames the first photo.
- The map is drawn from OpenStreetMap data (`public/harta.svg`); the names are HTML labels, so they keep their size on phones. The pins use the coordinates published by the company.
- Six items, a long group name and the phone button need the 1280 px breakpoint; at 1100 px they overflowed while `menu-test.mjs` passed.
- `src/blocks/Table.tsx` turns each row into a small list on phones.
- The Facebook and velux.ro links answered on 22 December 2026; what the Facebook page shows was not checked.
