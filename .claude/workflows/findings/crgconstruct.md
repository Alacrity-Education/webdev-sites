# crgconstruct

Redesign prototype for CRG EXPERTCONSTRUCT SRL, construction company, București. Source: https://www.crgconstruct.ro/ (Romanian).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` (logo; "Pagina de început" in the footer) |
| Despre CRG | `/despre-crg` |
| Portofoliu | `/portofoliu`: the two published lists; the works are grouped by kind |
| Certificari | `/certificari`: the eight scans, each with the date until which it was valid |
| Servicii | dropdown "Servicii", first item `/servicii` |
| Galerie | `/galerie` |
| Contact | `/contact`; the contact form is linked |
| Side group "Servicii si Tarife" | dropdown "Servicii": `/tarife` and the six items for hire, `/inchirieri#...` |
| Side group "Dictionar" | dropdown "Dicționar": `/dictionar`, same section names as the original (`#au`, `#ac`...) |
| Block about the EU-funded project, "Detalii program" | last block of `/` and `/proiect-european` |

## Questions for the firm

- Current price list, and from which date?
- Hire: price per day, deposit, transport, models and technical data?
- Certificates in force today?
- Office hours? Is Str. Biserica Amzei 29 the address for visits?
- Works after 2017, and the year of each work in the list?
- Name of the client "Nelia Fine Stayle": is this the right spelling?
- Which photos may show the building in Otopeni without the signs of its tenants?

## Notes

- Prices (184 rows, 15 chapters) and works are dated November 2017, the last change of those pages in the public WordPress API. The date is in the heading, with the request to phone first.
- In the price list the unit is written with the price ("100 lei/ax"), so two columns are enough on a phone. The search ignores diacritics and compares words from their beginning or by stem: a plain substring search finds "uși" in "inclusiv". A script compared every row with the source.
- The texts of the dictionary are from 2013. Definitions and lists of documents are kept; deadlines and fees are left out, and visitors are sent to the town hall.
- Private clients are listed without house numbers. Names of persons are left out.
- The notice of the EU project is copied word for word, with diacritics; its contact line keeps the company's e-mail only.
- Photos are linked in the 1024 px size that WordPress already has. Our own copies: the first photo (cropped, three widths) and the three logos of the EU notice.
- The logo is redrawn as SVG from the published PNG: letters traced with `potrace`, the two lines drawn by hand. The step of those lines cuts the yellow sheet of the first screen and the top of the footer.
- Code started from the `arnold` branch. New blocks: `Offer`, `Index`, `Prices` (with `PriceList`), `Rentals`, `Terms`, `Project`, `Works` with groups.
