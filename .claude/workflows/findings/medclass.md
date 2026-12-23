# medclass

Source: https://medclass.ro/. Romanian only.
A private outpatient centre in one three-floor building in Roman: cabinets, laboratory, occupational medicine, home care, optics. Appointments by phone.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/`: the list of cabinets by floor is the first screen |
| Istoric | `/istoric`, with the way the clinic presents itself |
| Servicii, group Specializari (16 cabinets) | `/servicii`, one table with an anchor for each cabinet |
| Servicii, group Explorari / Analize | `/explorari-analize#explorari` and `#laborator` |
| Servicii, group Medicina muncii (Descriere, Legislatie) | same text as the page Medicina muncii, so only there |
| Servicii, "Pregatiri pentru analize" | `/explorari-analize#pregatire`, to be filled in by the clinic |
| Medicina muncii (Descriere, Principii, Legislatie) | `/medicina-muncii`, same three sections; the excerpts from the law are linked, not copied |
| Galerie | `/galerie`, the same 19 photos by floor |
| Contact | `/contact`; the message form is linked |
| Home care and optics (named on the home page only) | `/explorari-analize#domiciliu`, `/optica-medicala` |

The order and labels of the bar are the original ones. Servicii and Medicina muncii became dropdowns, because the original groups them inside the page.

## Questions for the firm

- Which doctors consult now, on which days and hours, and which cabinets work with CAS?
- Hours of the building, laboratory, optics shop and permanence centre; Saturday hours?
- Hours for general medicine, homeopathy and work psychology?
- Who runs the laboratory, and at which address? List of tests, prices, preparation, how results are given?
- Home care: area, conditions, price, and which investigations are done at home?
- Titles of the doctors, company details, the ISO certificate in force?

## Choices

- The request to confirm doctor, day, hour and CAS stands above the timetable.
- "CAS" marks the five cabinets whose page mentions settlement with a referral.
- "Chirurgie / Ecografie" is one row in the timetable.
- The laboratory section names both the clinic's laboratory and Prolife Diagnostics Roman, without a link.
- Goods in the optics shop come from the sign in the clinic's photo.
- Names of the staff are written as the clinic writes them.
- Light footer, so that the site does not look like savmed.

## For the next site

- `src/components/Hero.tsx`: a photo of the building beside a list whose rows are as tall as the floors. It works because the photo is shown at its own proportions; below 1152 px the two only stand side by side.
- `ScheduleTable.tsx`: a week table by cabinet with a day filter, and a list of who works on one day. On phones each day becomes a line, without empty days.
- `font-stretch` needs `axes: ['wdth']` in `next/font` for Archivo.
- A small logo traces cleanly with `potrace` after enlarging it ten times and blurring it slightly before the threshold.
