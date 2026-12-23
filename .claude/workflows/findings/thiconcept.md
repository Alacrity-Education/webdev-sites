# thiconcept

Source: https://thiconcept.ro/ (Romanian only), read on 23 December 2026. There is no `robots.txt` (404), no terms page and no copyright notice.

## Original menu and where each item went

A flat bar of six items. "Produse" and "Aplicatii" lead to list pages, so they became dropdowns here. Same order and labels.

| Original | Here |
| --- | --- |
| Home | `/` |
| Despre Companie | `/despre-companie` |
| Produse: Elastopor H, Elastocoat, Insonorizant | `/produse` and one page each; the cost list from the Elastocoat page is at `/produse#costuri`, because it also covers attics and floors |
| Aplicatii: 13 applications | `/aplicatii` and one page each, grouped by part of the building (the original groups by interior and exterior) |
| Galerie proiecte | `/galerie`, with the photos and drawings from the home page and slides |
| Contact | `/contact`; the form stays on the official page and is linked |
| Home page boxes: Termo, Hidro, Fono | the three materials on `/` |

## Open placeholders

- History, team, equipment, area served, works carried out (`/despre-companie`, `/galerie`).
- Opening hours, mobile number, legal name, tax code (`/contact`). The site prints "THI Concept" and "Termo Hidro Izolatii", not the legal form.
- Current data sheets, fire class and certificates of Elastopor H; approval of Elastocoat C for drinking water; thickness and sound absorption of Insonorizant.

## Choices to confirm with the company

- Conductivity of the foam is published with three values: 0,023 (declared at 10 °C), 0,025 (comparison with other materials) and 0,028 (U tables). Each is shown with its own table.
- Closed cells: "up to 95%" is used; another line says 98%.
- U values are published in W/(mK); shown in W/(m²·K), the usual unit of U. Heat loss of a wall: "kw" is shown as kWh.
- Attic floor table: 120 mm and 140 mm both have 0,22, copied as published. The two walls with an air layer have the same description but different values without insulation (1,28 and 1,51).
- The interior and the plastered exterior wall have no U table; both pages carry a placeholder.
- Epoxy and polyurethane floors stand only in the cost list; they are named on `/despre-companie` with a link to it.
- The comparison with other materials leaves out the foam concrete line, whose figures do not match.
- Left out: the supplier's ISO certificates (no date), "fireproof" and the remark about allergies. They need current documents.
- The cost list has no date; it is under a heading that says so, with a request to phone.
- "Hidroqartz" is spelled "Hidroquartz".
- The second domain printed on the contact page is not linked.
- No photo is presented as a work of the company: the source gives no place or date.

## For the next site

- Motif: the roof of the logo over the main photo. `clip-path: polygon()` on the linked photo and an SVG roof on top, so no copy of the photo is needed.
- Scanned drawings with a printed caption: `crop` in `content/media` shows only the top part with `object-fit: cover` and `object-position: top`; the caption is written as text.
- A table of values with one bar per row (`src/blocks/Bars.tsx`) needs only three columns, so it fits a phone without stacking.
- Pictures of 250 to 350 px: size the card columns to the file instead of enlarging it.
- Check the port: `serve.mjs` on a taken port tests another site. Ask the system for a free one (bind to port 0).

## Final check

- Source lines, reading dates and remarks about what is or is not published were taken off the pages. Where a detail is old or missing, the page only asks visitors to phone. The sources and open questions are in this file.
