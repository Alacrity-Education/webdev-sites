# panteraguard

Source: https://panteraguard.ro/ (Romanian only), read on 23 December 2026. `robots.txt` allows all.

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

## Questions for the company

- What are the number and validity of the operating licence, which area is served and how are prices set (`/servicii`)?
- Which training authorisations are in force, and when are the courses, how long and at what price (`/instruire`)?
- What are the opening hours, dispatch phone number and privacy information (`/contact`)?
- What are today's figures of staff and equipment (`/dotari`)?

## Choices to confirm with the company

- The figures on `/dotari` are shown only there, with a request to phone.
- Price of the control for explosives and radioactive substances: visitors are asked to phone.
- Training authorisation: the one in force is an open question.
- The emblem in the header is redrawn from the banner, in the flat form it has on the cars.
- In the cleaning lists, hand tools are summed up as "unelte de mână".
- The two certificates and the plan to buy ATVs are not used.
- The administrative office is shown first, as the address for visits; the registered office is on `/contact`. The map link opens the institute building at that address in OpenStreetMap (way 166324277).

## For the next site

- Small photos (300 to 550 px): a photo with dark edges, faded into a black first screen with a CSS mask, fills the space without a large file. The others are never shown wider than their own size (`src/components/Photo.tsx`).
- `serve.mjs` stops silently when its port is taken: check the page title before starting any test, and stop the script if it is another site.
- A greyscale emblem on a coloured star: `magick -fx "(r-b)<0.28?0:1"` separates the two, then `potrace`.
- Five menu items, a two-word name and a phone button were 14 px too wide at 1024 px: the menu changes at 1100 px. Test 360 px as well; the header was 9 px too wide there while 320 and 375 px passed.

## Final check

- Working notes were taken off the pages.
