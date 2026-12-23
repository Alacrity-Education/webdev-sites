# autonomconstruct

Redesign prototype for AUTONOM CONSTRUCT SRL (Autonom Construct), Oradea, Bihor county: fences and gates (Dirickx, Van Merksteijn) and titanium-zinc (VMZINC). Source: https://www.autonomconstruct.ro/ (Romanian only, read on 23 December 2026). `robots.txt` allows everything.

## Original menu and where each item went

The original has two large buttons (Garduri, Titanzinc) and three tabs (Despre noi, Furnizori, Contact), without dropdowns. The lists on the first two pages became the dropdowns.

| Original | Here |
| --- | --- |
| Garduri | dropdown: `/garduri`, then its 11 entries in four groups, then the drawings page |
| Gard cu panou zincat, plastifiat Vanmerksteijn, plastifiat Dirickx | sections of `/garduri/panouri` |
| Plasă împletită, plasă sudată (rolă), gard agricol | sections of `/garduri/plasa` |
| Gard mobil, terenuri de sport, securitate | sections of `/garduri/santier-sport-securitate` |
| Porţi Vanmerksteijn, porţi Dirickx | sections of `/garduri/porti` |
| Fișe tehnice și desene de detaliu | `/garduri/fise-tehnice`: all 24 drawings and 21 sheets, linked |
| Titanzinc (VMZINC) and its four galleries | dropdown: `/titanzinc` and its sections |
| Despre noi (the original home page) | `/despre-noi`, and in short on `/` |
| Furnizori, dirickx.php, vanmerksteijn.php | `/furnizori`, one row per manufacturer |
| Contact | `/contact`; the form is linked, not copied |

## Open placeholders

- Opening hours.
- Fiscal code and trade register number.
- The company's own works, with places and years.
- Prices, stock, delivery area, founding year (no box on the page).

## Choices

- VMZINC: no country is given.
- Mesh and heights of AXIS C and AXIS S follow the product sheets of 2014 and 2013.
- Axial and Bastille rolls follow their product sheets.
- The manufacturer's name is written "Van Merksteijn".
- Guarantees are the manufacturers': pages ask visitors which guarantee is given now.

## Notes

- Installation is offered for fences, "prin colaboratorii noștri".
- Captions repeat the original titles.
- All photos are linked. The home page shows one beside a flat field, not across the screen.
- Links to manufacturers: www.dirickx.com and www.vmzinc.com.
- The logo is redrawn as SVG: the lettering matches Libre Caslon Text.
- The year of a sheet is the one printed on it.
- The text of the AXIS C and AXIS S sheets is drawn as outlines: read them by eye, `pdftotext` returns nothing.
- Code started from the `geoconstruct` branch. New blocks: `Table` (rows become lists on phones), `PanelTypes` (bent and straight panel drawn in millimetres), `Drawings` (DWG and PDF side by side), `Suppliers`, `Zinc`.

## Questions for the company

- Which brands does the company represent today, and with which guarantees?
- Does the company sell bitumen membranes, Sopro products and facade profiles?
- Who installs the titanium-zinc?
- Which photos show the company's own works, with place and year?
