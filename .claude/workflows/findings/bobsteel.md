# bobsteel

Redesign prototype for BOB STEEL CONSTRUCT SRL, Mangalia, Constanța county. Source: https://bobsteelconstruct.ro/ (Romanian).

## Original menu and where each item went

The original menu is flat: six entries. The subjects below come from the services list on its home page, which links to the same addresses.

| Original | Here |
| --- | --- |
| `index.php` | `/`: services, ABS certificate, contact |
| `page.php?id=9` (thickness measurement with ultrasound, RX control of welds) | `/servicii#masuratori-si-control-rx` |
| `page.php?id=10` (magnetic particle control under water) | `/servicii#control-sub-apa` |
| `page.php?id=11` (blasting, painting) | `/servicii#sablare-si-vopsitorie` |
| `page.php?id=12` | Question for the company: which subject belongs here? |
| `contact.php` | `/contact`; its message form is replaced by phone and an e-mail with headings to fill in |

New page: `/certificate`, for the certificate pictures that stand on the original home page. The menu labels are ours.

## Open placeholders

- About the company, logo, photos of works.
- Standards, methods, equipment, working area, lead times and prices of each service.
- Certificates valid today: names, numbers, dates.
- Opening hours, and who answers requests for an offer.

## Notes

- The logo and the pictures in `/images/` are to be supplied by the company (`robots.txt` closes that folder). The ABS certificate is linked.
- The ABS certificate is valid from 13 February 2017 to 12 February 2020. The dates stand on `/certificate` and `/servicii`; the home page has one link. Which certificates are valid today?
- Does the company also work on ships? The site names only the five listed services and the ABS service, "ESP Hull Gauging Firm".
- Ultrasound is for thickness measurement and RX for welds: two separate services.
- Staff names are left out; the roles are kept ("Operator PC").
- The postcode comes from the ABS certificate. The map link is a search for the published address.
- Without photos: `HullDrawing` fills the first screen and `ServiceDrawing` has one small section drawing per service. The home page says they are illustrations. The hull and water run past the `viewBox` with `overflow: visible`, so one drawing fits every width.
- Overpass sits high in its line: buttons and menu need about 0.2rem more padding above than below.
- Code started from the `buildeco` branch. Two blocks are new: `Services` and `Certificate`.
