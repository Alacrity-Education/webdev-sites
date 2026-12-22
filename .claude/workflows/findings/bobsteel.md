# bobsteel

Redesign prototype for BOB STEEL CONSTRUCT SRL, Mangalia, Constanța county. Source: https://bobsteelconstruct.ro/ (Romanian, read on 22 December 2026).

## Original menu and where each item went

The original menu is flat: six entries. The subjects below come from the services list on its home page, which links to the same addresses.

| Original | Here |
| --- | --- |
| `index.php` | `/`: services, ABS certificate, contact |
| `page.php?id=9` (thickness measurement with ultrasound, RX control of welds) | `/servicii#masuratori-si-control-rx` |
| `page.php?id=10` (magnetic particle control under water) | `/servicii#control-sub-apa` |
| `page.php?id=11` (blasting, painting) | `/servicii#sablare-si-vopsitorie` |
| `page.php?id=12` | No page: its subject is still to be supplied |
| `contact.php` | `/contact`; its message form is replaced by phone and an e-mail with headings to fill in |

New page: `/certificate`, for the certificate pictures that stand on the original home page. The menu labels are ours.

## Open placeholders

- About the company, logo, photos of works.
- Standards, methods, equipment, working area, lead times and prices of each service.
- Certificates valid today: names, numbers, dates.
- Opening hours, and who answers requests for an offer.

## Notes

- `robots.txt` closes `/images/` to all robots. The logo, slides and four certificate pictures are there, so they were not opened, linked or named. The ABS certificate is outside that folder and is linked.
- The ABS certificate prints its own validity, 13 February 2017 to 12 February 2020. Every page that mentions it says that this period has ended: the first version said so only on the certificate page.
- "Ship repair" is not on the company's list of services, so the site does not claim it. The only mention of ships is the ABS service name, "ESP Hull Gauging Firm".
- Ultrasound is published for thickness measurement and RX for welds. Do not merge them into "ultrasonic weld inspection".
- Staff names are left out; the roles are kept as published ("Operator PC" is the company's wording).
- The street address is the one written on the contact page; the ABS certificate has the same one and gives the postcode. The map link is a search for the published address.
- Without photos: `HullDrawing` fills the first screen and `ServiceDrawing` has one small section drawing per service. The home page says they are illustrations. The hull and water run past the `viewBox` with `overflow: visible`, so one drawing fits every width.
- Overpass sits high in its line: buttons and menu need about 0.2rem more padding above than below.
- Code started from the `buildeco` branch. Two blocks are new: `Services` and `Certificate`.
