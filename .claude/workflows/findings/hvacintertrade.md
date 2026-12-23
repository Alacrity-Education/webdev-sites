# hvacintertrade

Source: https://hvacintertrade.ro/ (Romanian only), read on 22 December 2026.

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

## Choices to confirm with the company

- The filter on `/referinte` sorts works by the installations the list names. "Hidranți" and "detecție incendiu" count as fire protection, "retehnologizare centrală termică" as heating.
- The account number is shown with a request to confirm it before paying.
- The logo is redrawn as SVG, with the ring beside the lettering instead of above it.

## Questions for the firm

- Which opening hours, postal code, contact person and emergency number apply?
- Which founding year, staff and certificates should the site name?
- What do design and equipment sales include, under which authorisation number, and at what prices?
- Which works may be named today, how are their names written, and in which year was each done? Can the firm send photos?
- Are there openings now? The careers section follows `cariere.html`.
- Is the bank account still in use?

## For the next site

- A section through a building, with one label for each service, fills the first screen and explains the services.
- One SVG file serves both the first screen (inlined) and the pictures of the services: `<img src="/cladire.svg#svgView(viewBox(x y w h))">` shows a part of it.
- A ground line that runs across the whole screen: draw the ground from -3000 to 3760 in the SVG, `overflow: visible` on the SVG and `overflow: clip` on the section.
- Leave SVG labels out below about 700 px and name the same parts in a list under the drawing.
- A button drawn with `inline-flex` pushes the arrow of an external link to the far side when its label wraps at 320 px. `inline-block` keeps it after the last word.
