# medclass

Official website: https://medclass.ro/ (read 23 December 2026, Romanian only, a plain copyright line in the footer, no terms page).
A private outpatient centre in one three-floor building in Roman: cabinets, laboratory, occupational medicine, home care, optics. Appointments by phone.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/`: the list of cabinets by floor is the first screen |
| Istoric | `/istoric`, with the way the clinic presents itself |
| Servicii, group Specializari (16 cabinets) | `/servicii`, one table with an anchor for each cabinet |
| Servicii, group Explorari / Analize | `/explorari-analize#explorari` and `#laborator` |
| Servicii, group Medicina muncii (Descriere, Legislatie) | same text as the page Medicina muncii, so only there |
| Servicii, "Pregatiri pentru analize" | `/explorari-analize#pregatire`, a placeholder |
| Servicii, "Stiati ca?" | not carried over |
| Medicina muncii (Descriere, Principii, Legislatie) | `/medicina-muncii`, same three sections; the excerpts from the law are linked, not copied |
| Galerie | `/galerie`, the same 19 photos by floor |
| Contact | `/contact`; the message form is linked |
| Home care and optics (named on the home page only) | `/explorari-analize#domiciliu`, `/optica-medicala` |

The order and labels of the bar are the original ones. Servicii and Medicina muncii became dropdowns, because the original groups them inside the page.

## Open placeholders

- Opening hours of the building, laboratory, optics shop and permanence centre; Saturday hours.
- Hours for general medicine, homeopathy and work psychology (listed by floor, without a schedule).
- Who runs the laboratory now and its address; prices, list of lab tests, preparation for tests, how results are given.
- Home care: area, conditions, price, and which investigations are done at home.
- Titles of the doctors, company details, the ISO standard and its date.

## Choices to check

- Doctors' hours are the published ones. The official pages carry no date, so every place asks visitors to phone first.
- "CAS" marks the five cabinets whose page says "Decontare CAS cu bilet de trimitere de la medicul de familie".
- The official item "Chirurgie" opens the schedule of the ultrasound cabinet. The home list says "Chirurgie Generala/Echografie", so both words are shown.
- Goods in the optics shop come from the sign in the clinic's photo 2, which has no date. The fields on the laboratory sign (photo 1) are too small to read for certain, so they are not listed.
- Laboratory: the history page speaks of the clinic's own laboratory since April 2009, while the newer list of services (August 2025) sends to Prolife Diagnostics Roman. The page names both and asks visitors to phone; the address of the laboratory is not linked until the clinic confirms it.
- Names of the staff are written as the clinic writes them. Staff numbers from 2008-2009 are left out.
- Spelling corrected: Pneomologie, Echografie, missing diacritics.

## For the next site

- `src/components/Hero.tsx`: a photo of the building beside a list whose rows are as tall as the floors. It works because the photo is shown at its own proportions; below 1152 px the two only stand side by side.
- `ScheduleTable.tsx`: a week table by cabinet with a day filter, and a list of who works on one day. On phones each day becomes a line, without empty days.
- `font-stretch` needs `axes: ['wdth']` in `next/font` for Archivo.
- A small logo traces cleanly with `potrace` after enlarging it ten times and blurring it slightly before the threshold.
