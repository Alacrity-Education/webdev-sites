# amperproiect

Source: https://amperproiect.ro/ (Romanian only: six pages, one category, three posts; read in December 2026).

## Menu

The original menu is flat, so this one is too. Same labels and order.

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Despre noi (`/despre-noi/`) | `/despre-noi`: works grouped by kind, beneficiaries |
| Servicii (`/servicii/`) | `/servicii`: `#proiectare`, `#executie`, `#panouri-iluminat` (the last from the side list of the inner pages) |
| Atestari si certificari (`/evenimente/`) | `/atestari-si-certificari` |
| Din presă (`/category/din-presa/`) | `/din-presa`: date, publisher, title, one sentence, link to each excerpt |
| Coltul verde (`/coltul-verde/`) | `/coltul-verde`: the photovoltaic job of 2015, and the link to www.afm.ro |
| Contact (small menu, top right) | the highlighted button, `/contact`. The form is linked, not copied |

## Questions for the firm (pages still to be filled)

- Team; own photos and recent works (`/despre-noi`)?
- ANRE attestations in force: type, number, validity? Certificates in force: standard, edition, number, validity (`/atestari-si-certificari`)?
- Working hours; CUI and trade register number (`/contact`)?

## Choices

- Design covers 0,4–110 kV and execution 0,4–20 kV: the home page keeps the two apart for each voltage. "0,4–110 kV" for attestation C1B follows the services page.
- Address: street and postcode from the contact page, Oradea from the site's title.
- "Lucrări în nouă județe" counts the counties named in, or containing the places of, the list of works. Mădăras is not placed on the map.
- The firm's statement that no client ever complained is left out.
- Standards and attestations carry their date in the headings; the SRAC marks are not shown.
- Press: only dates, titles and own one-sentence summaries. No photos, quotes or payback figures from the articles.
- "Coltul verde" keeps its link to www.afm.ro, which has to be opened by hand: it does not answer automated requests.

- The home page opens on near-black, with red only on the phone button; `public/og.jpg` is a capture of it.

## Questions for the firm

- Are photovoltaic works like the one of 2015 still taken on?

## For the next site

- First screen: `src/components/ControlPanel.tsx`, a control panel with three ammeters whose needles rise once. Its name plates return as row headings (`src/blocks/Plates.tsx`).
- `src/blocks/Counties.tsx`: map of counties from Natural Earth (public domain), with the plate codes instead of names on phones.
- Nominatim and GeoNames refuse robots in `robots.txt`; Natural Earth on GitHub was enough for a map of counties.
- The logo's lettering is close to Fira Sans, so its letters are Fira Sans outlines fitted to the original widths.
