# ovidiuinstalatii

Source: https://ovidiuinstalatii.ro/ (Romanian only, read in December 2026).

## Menu

The original menu is flat, so this one is too. Same labels, same order.

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Servicii | `/servicii` |
| Servicii instalatii (page title "Intretinere si interventii rapide") | `/servicii-instalatii` |
| Clienti (page title "Portofoliu clienti") | `/clienti` |
| Service centrale termice | `/service-centrale-termice` |
| Contact | `/contact`. Messages go by phone and e-mail; there is no form |
| Service aer conditionat | `/service-aer-conditionat` |
| Politica de Cookies (footer) | link to the company's page, in the footer |

## Questions for the company

- Can the company send its logo file? The name is set in type.
- What are the price and length of the subscription (`/servicii-instalatii`)?
- What are the number, field and validity of the authorisations (`/servicii`)?
- What are the names of the clients shown as a logo, and can it send photos of works (`/clienti`)?
- What are the tax code, trade register number and office hours (`/contact`)?
- What are the terms of the guarantee, and which brands of boilers and air conditioners are serviced?

## Choices

- `robots.txt` excludes `/images/` and `/templates/`, so no photo or logo was opened, copied or linked. All drawings are our own (`src/components/Drawings.tsx`).
- The answer in 4 hours and the repair in 24 hours are shown as part of the subscription, with a request to confirm the conditions by phone. 24/7 is shown in general.
- The 100 lei call-out fee is shown with a request to confirm it by phone. The subscription includes free call-outs, so the pages that show both say so next to the fee.
- "Partner of ROMSTAL since 2001" is not given as a founding year.
- The street is written "Polonă", as on OpenStreetMap.

## Share picture

`public/og.jpg` (1200 x 630) is a capture of the first screen, named in `src/utilities/siteMetadata.ts` for every page.

## For the next site

- Before planning around photos, compare their folder with `robots.txt`: Joomla sites can exclude `/images/`.
- Structure borrowed from `site/instal5f` (reader, blocks, plain CSS). New blocks: `Doors` (cards with a drawing) and `Terms` (two sets of conditions side by side).
- One drawing for both layouts: the pipe is a group of its own, upright on wide screens and turned 90 degrees on phones, so it runs off both sides under the text.
- Seven items and the phone button fit from 1340 px with a condensed width of the same font (`font-stretch`, Asap with the `wdth` axis).
