# autonomconstruct

Redesign prototype for AUTONOM CONSTRUCT SRL (Autonom Construct), Oradea, Bihor county: fences and gates (Dirickx, Van Merksteijn) and titanium-zinc (VMZINC). Source: https://www.autonomconstruct.ro/ (Romanian only, read on 23 December 2026). `robots.txt` allows everything. There is no terms page and no copyright notice of the company.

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

`material.php` (bitumen membranes, Sopro) and `synodecor.php` (facade profiles) are in the sitemap but no page links to them, so they are left out. The company should say whether it still sells these.

## Open placeholders

- Opening hours.
- Fiscal code and trade register number.
- The company's own works, with places and years.
- Also missing, without a box on the page: prices, stock, delivery area, founding year.

## Sources that differ

- VMZINC is "(Franța)" on the home page and "cu sediul în Belgia" on the suppliers page. The catalogue explains it: the owner, Umicore, is Belgian and the zinc is rolled in France. No country is given here.
- Mesh of AXIS C and AXIS S: 200 × 50 and 100 × 50 mm in the Romanian catalogue (2007–2008), 200 × 55 and 100 × 55 mm in the sheets of 2014 and 2013. The newer sheets are used. The same for heights.
- Axial and Bastille rolls: the sheets of November 2007 and July 2002 are used, not the table of the catalogue. Bastille agrees in both.
- The name is written "Vanmerksteijn" in the text and "Van Merksteijn" in headings and sheets. The second is used.
- Guarantees (Dirickx 10 years, Van Merksteijn 5–10 years) are the manufacturers', undated: pages ask visitors to request the current terms.

## Notes

- Installation is offered for fences only, "prin colaboratorii noștri". The site does not say who installs the zinc.
- The photo galleries of the original do not say that the works are the company's own; several are from the manufacturers' catalogues. Captions repeat the original titles and nothing more.
- Photos left out: `porti4`, `citroenm5`, `santier6` and `plasa-impletita-verde-2` (other companies' brands), `siofok` and `panouzincat2` (text in Hungarian), `pzincat3` (camera date), `izvorani3` (a sign pasted into the picture), and a few near duplicates.
- All 84 photos are linked. The widest are 1000 px, so the home page shows one of them beside a flat field, not across the screen.
- The website of Van Merksteijn answered 403, so it is not linked. www.dirickx.com and www.vmzinc.com open.
- The logo exists only inside a header picture. It is redrawn as SVG: the lettering matches Libre Caslon Text, the grid was measured from the enlarged picture.
- The year of a sheet is the one printed on it (small type on the edge or in the corner); the date inside the PDF file is often later.
- Two sheets (AXIS C, AXIS S) have their text as outlines: look at them, `pdftotext` returns nothing.
- Code started from the `geoconstruct` branch. New blocks: `Table` (rows become lists on phones), `PanelTypes` (bent and straight panel drawn in millimetres), `Drawings` (DWG and PDF side by side), `Suppliers`, `Zinc`.

The gate photo with another company's lorry (`industriale1.jpg`, Cluj-Napoca) is not used; the About page shows `industriale2.jpg` instead.
