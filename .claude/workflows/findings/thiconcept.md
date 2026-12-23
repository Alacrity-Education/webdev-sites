# thiconcept

Source: https://thiconcept.ro/ (Romanian only), read on 23 December 2026.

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

## Choices to confirm with the company

- Conductivity of the foam: 0,023 (declared at 10 °C) stands with the technical data, 0,028 with the U tables.
- Closed cells: "up to 95%" is used.
- U values are shown in W/(m²·K), heat loss in kWh.
- Epoxy and polyurethane floors are named on `/despre-companie` with a link to the cost list.
- No comparison of thickness with other materials.
- Not used: the supplier's ISO certificates, "fireproof" and the remark about allergies.
- The price list carries a request to ask for today's price.
- Only thiconcept.ro is linked.
- No photo is presented as a work of the company.

## Questions for the firm

- Can the firm send its history, team, equipment, area served and works carried out (`/despre-companie`, `/galerie`)?
- What are the opening hours, mobile number, legal name and tax code (`/contact`)?
- Can it send data sheets, fire class and certificates of Elastopor H, the approval of Elastocoat C for drinking water, and the thickness and sound absorption of Insonorizant?
- What is U at 180 mm for the roof insulated on the rafters, and at 140 mm for the attic floor? These two rows are not shown.
- Which conductivity applies to the foam used today, and what thickness replaces other materials?
- What are today's prices, and do they include VAT?
- What is the difference between the two walls with an air layer (U of 1,28 and 1,51 without insulation)?
- What are the U values of the interior wall and the plastered exterior wall?

## For the next site

- Motif: the roof of the logo over the main photo. `clip-path: polygon()` on the linked photo and an SVG roof on top, so no copy of the photo is needed.
- Scanned drawings with a printed caption: `crop` in `content/media` shows only the top part with `object-fit: cover` and `object-position: top`; the caption is written as text.
- A table of values with one bar per row (`src/blocks/Bars.tsx`) needs only three columns, so it fits a phone without stacking.
- Pictures of 250 to 350 px: size the card columns to the file instead of enlarging it.
- Check the port: `serve.mjs` on a taken port tests another site. Ask the system for a free one (bind to port 0).
