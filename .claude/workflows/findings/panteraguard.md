# panteraguard

Source: https://panteraguard.ro/ (Romanian only), read on 23 December 2026. `robots.txt` allows all. No terms page, no copyright notice.

## Original menu and where each item went

A flat menu of five items; kept flat, same order and labels.

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Servicii | `/servicii`: one section per service, merging "Principalele servicii" and "Misiuni" |
| Dotari | `/dotari` |
| Instruire | `/instruire` |
| Contact | `/contact` |
| Pantera Ecologica (linked from the text of Servicii) | `/curatenie`, linked from `/servicii`, the home page and the footer |

## Open placeholders

- Operating licence (number, validity), area served, how prices are set (`/servicii`).
- Training authorisations in force; dates, length and price of courses (`/instruire`).
- Opening hours, dispatch phone number, privacy information (`/contact`). A dispatch number is painted on the car in one photo of the source page, but its last digits cannot be read with certainty, so it is not given.

## Choices to confirm with the company

- The figures on `/dotari` carry no date on the source page. They are shown only there, with a request to phone.
- The control for explosives and radioactive substances is shown as free of charge only as a statement of the company's page, with a request to confirm.
- The emblem in the header is redrawn from the banner, in the flat form it has on the cars.
- Diacritics added. Repeated lines in the cleaning lists are shown once; hand tools are summed up as "unelte de mână".
- The two certificates and the plan to buy ATVs are left out.
- The administrative office is shown first, as the address for visits; the registered office is on `/contact`. The map link opens the institute building at that address in OpenStreetMap (way 166324277).

## For the next site

- Small photos (300 to 550 px): a photo with dark edges, faded into a black first screen with a CSS mask, fills the space without a large file. The others are never shown wider than their own size (`src/components/Photo.tsx`).
- `serve.mjs` stops silently when its port is taken: check the page title before starting any test, and stop the script if it is another site.
- A greyscale emblem on a coloured star: `magick -fx "(r-b)<0.28?0:1"` separates the two, then `potrace`.
- Five menu items, a two-word name and a phone button were 14 px too wide at 1024 px: the menu changes at 1100 px. Test 360 px as well; the header was 9 px too wide there while 320 and 375 px passed.

## Final check

- Source lines, reading dates and remarks about what is or is not published were taken off the pages. Where a detail is old or missing, the page only asks visitors to phone. The sources and open questions are in this file.
