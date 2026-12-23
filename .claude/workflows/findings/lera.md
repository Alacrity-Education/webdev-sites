# lera

Source: https://lera.ro/ (Romanian only), read on 23 December 2026. No `robots.txt` (404), no terms page, a plain copyright line.
Photos are linked from `https://lera.ro/large_images/` and `/slides/`; all are under 160 KB, at most 600 px wide (the slides 960 x 350).

## Original menu and where each item went

The site has a bar of three pages and a column with four groups. Here both are one bar. Page addresses are the same as on the original.

| Original | Here |
| --- | --- |
| Home | `/` |
| Despre noi | `/despre_noi` |
| Contact | `/contact` |
| Bar: Balustrade, Debitare cu jet (Facebook pages) | Links in the footer and on `/contact` |
| Debitare CNC: Debitare water jet | `/debitare_cnc` |
| Produse INOX: 11 pages | "Produse inox" dropdown, same order and labels, two headings; overview `/produse_inox` is new |
| Produse OTEL: 5 pages | "Produse oțel" dropdown, same order and labels; overview `/produse_otel` is new |
| Servicii: Servicii | `/servicii` |

The consumer protection office from the home page is on `/contact`.

## Open placeholders

- Water jet: materials, thicknesses, table size, drawing formats, photos (`/debitare_cnc`).
- Opening hours and the point on the map (`/contact`). OpenStreetMap has several streets called Strămuțați near Dumbrava Roșie, so there is no map link.

## Choices to confirm with the company

- Logo redrawn as SVG from the published 244 x 75 picture.
- Photo names are the company's own, with diacritics added; a repeated name gets a number in brackets.
- 46 of about 685 gallery photos are left out: signs of other businesses, dates printed in the picture, recognisable people. The full galleries stay on the company's site.
- "OL" (the company's word for steel) stays in the menu and photo names; titles say "oțel (OL) vopsit".
- The directors are named as on the contact page; only the general phone number is shown.
- "NOU!" beside the water jet has no date and was left out.
- The diplomas photographed one by one are for the 1999 to 2002 editions; the photo of the wall also shows Topul Firmelor 2003. Heading and captions give the years.
- Prices, delivery times and warranty terms are not published; the pages ask visitors to phone.

## For the next site

- Many photos of mixed shape: `Gallery.tsx` shows them uncropped in rows of equal height (flex-grow from width / height), 24 at a time. The enlarged photo has a prepared e-mail that names the model and gives the photo's address.
- The number of photos on each tile is counted from the page itself, so it cannot go wrong.
- `.slats` cuts a photo or a coloured area into slanted bars with one `clip-path` polygon; no extra elements.
- Photo sizes are needed for such rows: download each photo once, slowly, and put the copies into the tools' photo cache, so tests ask the site for nothing.
- Romanian counts: "65 de fotografii" but "102 fotografii" ("de" when the last two digits are 00 or 20 to 99).
