# hvacintertrade

Source: https://hvacintertrade.ro/ (Romanian only), read on 22 December 2026. There is no `robots.txt` (404) and no terms page; the footer has a plain copyright line.

## Original menu and where each item went

A flat menu of five items, so there are no dropdowns here either. Same order and labels.

| Original | Here |
| --- | --- |
| Home | `/` |
| Despre noi | `/despre-noi` |
| Servicii | `/servicii` |
| Referinte | `/referinte` |
| Contact | `/contact`; the form stays on the official page, linked from every page |
| Side links: Viziune, Tehnologie | `/despre-noi#viziune`, `/despre-noi#tehnologie`; also in the footer |
| Side links: instalații pentru clădiri, alimentări cu apă și canalizare, întreținere | `/servicii#cladiri`, `#apa-canalizare`, `#intretinere`; also in the footer |
| Cariere (side link on Contact) | `/contact#cariere` |
| Linkuri favorite (the web designer) | left out |

## Open placeholders

- Opening hours, postal code, contact person, emergency number (`/contact`).
- Founding year, staff, certificates (`/despre-noi`).
- Details of design and equipment sales, which only the page title mentions; authorisation number; prices (`/servicii`).
- Year and photos of each work (`/referinte`).

## Choices to confirm with the company

- Spelling put right in the list of works: "Bussines" to Business, "Creang" to Creangă, "Mercur" to Merkur, "residential" to rezidențial. "Casa Mariean" and "Tossto" are kept as published.
- The filter on `/referinte` sorts works by the installations the list names. "Hidranți" and "detecție incendiu" count as fire protection, "retehnologizare centrală termică" as heating.
- The account number is shown with a request to confirm it before paying.
- The logo is redrawn as SVG, with the ring beside the lettering instead of above it.

## Questions for the firm

- Are there openings now? The careers section says there are none, as on `cariere.html`.
- Which works may be named today, and in which year was each done?
- Is the bank account still in use?

## For the next site

- No usable photos of works: a section through a building, with one label for each service, fills the first screen and explains the services.
- One SVG file serves both the first screen (inlined) and the pictures of the services: `<img src="/cladire.svg#svgView(viewBox(x y w h))">` shows a part of it.
- A ground line that runs across the whole screen: draw the ground from -3000 to 3760 in the SVG, `overflow: visible` on the SVG and `overflow: clip` on the section.
- Leave SVG labels out below about 700 px and name the same parts in a list under the drawing.
- A button drawn with `inline-flex` pushes the arrow of an external link to the far side when its label wraps at 320 px. `inline-block` keeps it after the last word.

## Final check

- Source lines, reading dates and remarks about what is or is not published were taken off the pages. Where a detail is old or missing, the page only asks visitors to phone. The sources and open questions are in this file.
