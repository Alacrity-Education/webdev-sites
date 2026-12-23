# paradoxservice

Source: https://paradoxservice.ro/ (Romanian only), read on 23 December 2026. No `robots.txt` (404), no terms page, no notice of a move. The footer has a general "All rights reserved" line, without further conditions.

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
| Utile (clock, exchange rate, Facebook) | Facebook on `/contact`; the clock and the exchange rate were left out |

## Open placeholders

- Descriptions of the eight services and the area served (`/servicii`).
- Works and clients (`/despre-noi#referinte`).
- Licence and ISO certificate now in force (`/certificari`).
- Open positions (`/cariere`).
- Opening hours (`/contact`).

## Choices to confirm with the company

- Address and postcode as on the contact page (Str. Unirii nr. 7, 610064). The ISO certificate of 2013 adds "Bl. F4, Sc. C, Ap. 41"; the map link points to that building. OpenStreetMap has postcode 610072 there.
- The logo says "integrator de servicii de securitate", the text "integrator de sisteme de securitate". The title of the home page follows the text.
- Tax code and trade register number come from the operating licence shown on the site.
- The price of the Magellan 6250 (850 lei without VAT) has no date. It is only on `/servicii`, with a request to phone first.
- Diacritics added; "Avetizare" set to "avertizare", "multifunctiona" to "multifuncțională". "Lodif® Fresnel" is kept as published.
- The grouping of the services under "Sisteme" and "Consultanță, întreținere, instruire" is ours.
- The logo is redrawn as text with two triangles.

## For the next site

- No large photo: the two triangles of the logo stand on a ground line, the small one for homes and shops, the large one for banks and industry. The drawing says for whom the company works, in its own words (`src/components/Hero.tsx`).
- Pictures with a label set in them: crop the part without the label and show it at its own small size.
- Scans of certificates: linked image beside a list of issuer, scope and dates (`src/blocks/Documents.tsx`), so nobody has to read the scan on a phone.
- Two buttons and a long wordmark do not fit at 320 px; `menu-test.mjs` passes all the same. Measure `scrollWidth` at 320 px.
- Measure the last button of the bar against the page's right margin, not against the screen: at 1080 px it stuck out 30 px and no tool reported it. The bar now starts at 1160 px. Also measure just above every small breakpoint (421 px here).
