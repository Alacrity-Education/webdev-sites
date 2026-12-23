# eurotag

Read on 23 December 2026. No `robots.txt` (404), no terms page and no copyright notice. Romanian only, six pages.
Components started from `megaflex` (same trade); layout, colours, font, pictures and order of the pages are different.

## Original menu and where each item went

The original menu is flat, so this one is too.

| Original | Here |
| --- | --- |
| prima pagina | `/` |
| despre noi | `/despre-noi` |
| tipografia | `/tipografia` |
| etichete ("Tehnologia marcarii" on the front page) | `/etichete`, titled "Etichete și tehnologia marcării" |
| sleeve / shrink sleeve | `/shrink-sleeve` |
| contact | `/contact` |
| Design (front page) | `/tipografia#design`, linked from "Despre noi" |

## Open placeholders

- Opening hours; contact person.
- Minimum quantity, delivery time, file formats for printing.
- Printer models and prices.
- Today's team and machines; CUI and trade register number.

## Facts and dates

- Staff (about 50) and the machine list are from 2016 and always carry the year. The digital lines followed in 2021 and 2023.
- "Transport gratuit" and "suport tehnic" are only for contract customers: that footnote stands only in the picture of the sleeve page. They are rows of the table, not steps of the work.
- The list of materials stands only in the company history, under 2006, so both tables say so.
- Left out: the comparison with other Romanian printers and "among the best presses in the world".
- The printers in the picture on "Etichete" are not named on the page, so they are not captioned as Zebra or TSC.
- The product brands in the picture of bottles are not presented as clients.
- The list in "Cereți o ofertă" and the headings in the e-mail are ours.

## For the next site

- The eight pictures here are cut from larger page pictures and enlarged to twice their size (Lanczos), so they are kept in git.
  The largest gives a clean first screen up to about 1000 px wide because its background runs on in the page colour behind a fade.
- The logo was redrawn by hand from a page picture; the bars of the barcode were measured from the brightness along one line.
- The map comes from OpenStreetMap, where the company's building has its name and number. When the Overpass server is full,
  `api.openstreetmap.org/api/0.6/map.json?bbox=…` gives a small area at once.
- `menu-test.mjs` does not test just above the breakpoint. Six items, the logo and a phone button need 1220 px here.

## Final check

- Source lines, reading dates and remarks about what is or is not published were taken off the pages. Where a detail is old or missing, the page only asks visitors to phone. The sources and open questions are in this file.
