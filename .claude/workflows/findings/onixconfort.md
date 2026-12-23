# onixconfort (Onix Confort, Săvinești, Neamț)

Source: http://www.onixconfort.ro/, read on 23 December 2026: menu pages, all 155 product pages, one PDF.

## Original menu and where it went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Despre noi | `/despre-noi` |
| Instructiuni | `/instructiuni`; the drawings for fixing, terminals and mounting are linked |
| F.A.Q., with "Ce este o baterie AGM VRLA" | `/intrebari-frecvente`, section `#agm-vrla` |
| Deseuri; Oferte (PDF about used batteries) | `/deseuri` |
| Contact | `/contact`, with a link to the existing contact form |
| Picture tiles by use: auto, camion, moto, tractiune, stationare, motocultor | dropdown "Produse", group "După utilizare"; `/produse#auto` and so on, `/produse/moto-si-motocultor`, `/produse/tractiune-si-stationare` |
| Category column: Bosch, Varta, Exide, Tudor, Moll, Rombat (under "gel stationare") | dropdown "Produse", group "Pe mărci" |
| Echipamente de ridicat | `/produse/echipamente-de-ridicat` |
| Video tiles | links on the Bosch, Varta, Rombat and Moll pages |
| meniu_FG, anvelope, locomotive (no content) | left out |

## Choices

- Code skeleton from `site/agrimex`; menu from `parts/`. Own parts: `Arc`, `Finder`, `Catalog`, `BatteryTable`, `Brands`, `Locations`, `Equipment`, `Grid`.
- The logo was traced to curves from the published picture. Its two arcs, drawn again by formula in `Arc.tsx`, stand between the terminals of a battery whose case holds the search.
- The battery list is data: one file per brand in `content/catalog/`. Tudor rows come from the published price tables, which hold nine types without a product page.
- Prices carry a request to phone first. Tudor prices for cars, gel and AGM are published as depot prices, and the pages say so. No price means "la cerere".
- Product photos are 124 to 344 px wide, linked and never shown larger. One photo per range, captioned with the model in the picture.
- The five points are in one file, `content/globals/locations.json`, for the home and contact pages.

## Placeholders

- Street and number in Valea Lupului (Iași).
- Opening hours of the five points.
- Moll types; Yale models.

## For the next site

- A search on the home page works on a static site: a plain `<form method="get" action="/produse">`, and the list reads `?ah=` in the browser. Without JavaScript the whole list shows.
- Menu links to `/produse#camion` must clear the list's filters, or the section may not be there. Listen to `hashchange`.
- With `table-layout: fixed` and the last column left free, tables under each other stay aligned even when one lacks a column.
- Trace a logo with a white border around it; without one, `potrace` cuts the round shapes at the edge.

## Questions for the company

- Which prices apply today, and do they include VAT? What does "preț depozit" mean for a customer?
- For which brands are you an authorised distributor today?
- Opening hours? Full address in Valea Lupului and of the registered office?
- Are the five points and their phone numbers current?
- How large is the discount for used batteries, and at how many?
- Which environmental authorisations and ISO, AFER and RAR certificates are in force?
- Warranty terms by brand and range?
- How many customers today, and which figure may be shown?
- Photos of the shops, the mobile team and the workshop?
- Is home fitting offered in all four counties, and at what cost?
