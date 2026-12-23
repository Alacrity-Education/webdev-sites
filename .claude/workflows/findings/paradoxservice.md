# paradoxservice

Source: https://paradoxservice.ro/ (Romanian only), read on 23 December 2026.

## Original menu and where each item went

A flat menu of five items, kept in order, with "Servicii" added for what the home page showed.

| Original | Here |
| --- | --- |
| Acasa: Servicii (eight names) | `/` (list) and `/servicii` (a ready-addressed e-mail for each) |
| Acasa: Noutati (CT-V900-A, NV500), Oferta (Magellan 6250) | `/servicii#echipamente`, linked from `/` |
| Despre noi, with Referinte | `/despre-noi`, `/despre-noi#referinte` |
| Certificari | `/certificari`: the five scans, with their data as text |
| Cariere (a form) | `/cariere`: e-mail and phone |
| Contact (data, map, form) | `/contact`: data, link to the building on OpenStreetMap |
| Utile (clock, exchange rate, Facebook) | Facebook on `/contact`; the clock and the exchange rate are not carried over |

## Questions for the company

- How should the eight services be described, and which area is served (`/servicii`)?
- Which works and clients may be shown (`/despre-noi#referinte`)?
- Which licence and ISO certificate are in force (`/certificari`)?
- Are there open positions (`/cariere`)?
- What are the opening hours (`/contact`)?
- What is the price of the Magellan 6250? Visitors are asked to phone.

## Choices to confirm with the company

- Address and postcode as on the contact page (Str. Unirii nr. 7, 610064).
- The title of the home page reads "integrator de sisteme de securitate".
- Tax code and trade register number come from the operating licence shown on the site.
- The grouping of the services under "Sisteme" and "Consultanță, întreținere, instruire" is ours.
- The logo is redrawn as text with two triangles.

## For the next site

- The two triangles of the logo stand on a ground line, the small one for homes and shops, the large one for banks and industry. The drawing says for whom the company works, in its own words (`src/components/Hero.tsx`).
- Pictures with a label set in them: crop the part without the label and show it at its own small size.
- Scans of certificates: linked image beside a list of issuer, scope and dates (`src/blocks/Documents.tsx`), so nobody has to read the scan on a phone.
- Two buttons and a long wordmark do not fit at 320 px; `menu-test.mjs` passes all the same. Measure `scrollWidth` at 320 px.
- Measure the last button of the bar against the page's right margin, not against the screen: at 1080 px it stuck out 30 px and no tool reported it. The bar now starts at 1160 px. Also measure just above every small breakpoint (421 px here).
