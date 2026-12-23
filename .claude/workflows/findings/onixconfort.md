# onixconfort (Onix Confort, Săvinești, Neamț)

Source: http://www.onixconfort.ro/. Read: menu pages, all 155 product pages, one PDF.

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
| Category column: Bosch, Varta, Exide, Tudor, Moll, Rombat | dropdown "Produse", group "Pe mărci" |
| Echipamente de ridicat | `/produse/echipamente-de-ridicat` |
| Video tiles | links on the Bosch, Varta, Rombat and Moll pages |
| meniu_FG, anvelope, locomotive | left out |

## Choices

- Code skeleton from `site/agrimex`; menu from `parts/`. Own parts: `Arc`, `Finder`, `Catalog`, `BatteryTable`, `Brands`, `Locations`, `Equipment`, `Grid`.
- The logo was traced to curves from the published picture. Its two arcs, drawn again by formula in `Arc.tsx`, stand between the terminals of a battery whose case holds the search.
- The battery list is data: one file per brand in `content/catalog/`. Tudor rows come from the published price tables.
- Prices are marked "fără dată", with a request to ask for the price of the day. Tudor prices for cars, gel and AGM are published as depot prices, and the pages say so. No price means "la cerere".
- Product photos are linked and shown at their own size. One photo per range, captioned with the model in the picture.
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

- Which prices should be shown, and do they include VAT? What does "preț depozit" mean for a customer?
- For which brands are you an authorised distributor?
- Opening hours? Full address in Valea Lupului and of the registered office?
- Which address is current for each work point, and which phone number?
- How large is the discount for used batteries, and at how many?
- Which environmental authorisations and ISO, AFER and RAR certificates are in force?
- Warranty terms by brand and range?
- May the number of customers be shown, and which?
- Photos of the shops, the mobile team and the workshop?
- Is home fitting offered in all four counties, and at what cost?
