# getinstal

Source: https://getinstal.ro/ (Romanian only, small; read on 23 December 2026). No reuse restrictions found. The footer and the product list are dated 2017.

## Menu

The original menu is flat, so this one is flat too.

| Original | Here |
| --- | --- |
| home | `/` |
| servicii | `/servicii`, one section per service |
| produse | `/produse`, sections `#centrale` and `#alte-produse` |
| promotii (in the menu of two pages only) | `/produse#promotii`, linked from the footer |
| clienti | `/clienti`: recommendations and complaints |
| Footer: "Verificari centrale termice si instalatii gaz in targu mures" | `/servicii#verificare-centrala`, `#verificare-gaz`, and `#zona` for the area served |
| Footer blocks "Recomandari", "Locatie", "Contact" | `/clienti#recomandari`, `/contact` |

## Open placeholders

- Number, grade and validity of the ISCIR and ANRE authorisations (`/servicii`).
- Opening hours, work outside hours, tax code and trade register number (`/contact`).
- Photos of own work and references from clients (`/clienti`).

## To confirm with the company

- Products, partnerships and promotions: the product list is from 2017, the promotions have no date. The pages say so and ask visitors to phone.
- "Începând cu anul 2008" is given as the company writes it. It is not called the founding year.
- The company's note that gas detectors are mandatory cites an order from 2009. It is left out until confirmed.
- Vaillant is in the product list but not in the list of partnerships.

## Questions for the firm

- Which ISCIR and ANRE authorisations are in force, with number and validity?
- Should clients be told when their checks expire, and how?

## For the next site

- Logo: letters redrawn as straight shapes over an enlargement, flame and drop traced with `potrace` from a cubic enlargement of each colour on its own. Both are symbols in `public/logo.svg`, used with `<use>`.
- On a dark band the holes of a logo turn dark and change what it looks like. A white shape under the mark keeps it right.
- Map: `api.openstreetmap.org/api/0.6/map.json?bbox=...` gives a small area when Overpass does not answer. Streets are in `public/harta.svg`; the names are in the component, in the site's font.
- In a definition list with a label of two lines, put all lines of the value in one `dd`. Several `dd` leave a gap after the first.
- Structure borrowed from `site/instal5f` (reader, blocks, plain CSS). Five short menu items fit from 1024 px.

## Share picture

`public/og.jpg` (1200 x 630) is a capture of the first screen, named in `src/utilities/siteMetadata.ts` for every page.

## Final check

- Source lines, reading dates and remarks about what is or is not published were taken off the pages. Where a detail is old or missing, the page only asks visitors to phone. The sources and open questions are in this file.
