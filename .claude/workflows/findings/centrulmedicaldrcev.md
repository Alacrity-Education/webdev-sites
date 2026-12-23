# centrulmedicaldrcev

Centrul Medical Dr. Cev, Lugoj: private outpatient clinic with its own laboratory. Source: https://centrulmedicaldrcev.ro/
(read 23 December 2026; no `robots.txt`, no terms page, Romanian only). Code base: armedica's block structure, rewritten.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home (text about the clinic) | `/` and `/despre-noi`; the first menu item is "Despre noi" |
| Servicii > Specialități medicale | `/specialitati-medicale`, with a page each for ORL, pediatrie, gastroenterologie, cardiologie, endocrinologie; the others are sections, because only a name or one doctor is published |
| Servicii > Servicii medicale | `/servicii-medicale` (payment, analyses paid by the insurance house) |
| Medici > 7 names | `/medici` with all 12 doctors of the current list; the six with a biography have a page |
| Laborator | `/laborator` |
| Orar | `/orar` |
| Prețuri > Servicii medicale, Laborator | `/preturi`, `/preturi-laborator` |
| Contact | `/contact`; the form is a link to the official page |
| Sidebar: Specialități | the Servicii dropdown |
| Sidebar: Noutăți | questionnaire linked on `/despre-noi` and in the footer; the 2013 launch note was left out |
| Footer: Galerie foto, Parteneri | `/galerie-foto`, `/despre-noi` |

## Choices where official pages differ

- Results are handed out 15:00–16:00 in the timetable and 14:30–16:30 on the laboratory page. The pages use 15:00–16:00, which is valid under both.
- ATI: the doctor of the doctors' list and timetable (Giura Cătălin Victor), not the one on the two services pages.
- Hematology: "Guran" (doctors, timetable), not "Gurn". ORL: "Bogdan", not "Bogdam".
- Titles follow the doctors' list: Brînzei, Sima and Perian Cev "medic primar"; elsewhere each is also called "specialist". Damra: "medicină internă și gastroenterologie".
- Laboratory staff follow the doctors' list, not the laboratory page.
- Thyroid ultrasound is listed twice, at 80 and 100 lei: shown as "80 sau 100 lei", with a request to ask.
- Ag HBs is listed twice at the same price: shown once.
- The laboratory page recommends collection between 7:00 and 11:00, while collection opens at 8:00: written as "preferably before 11".
- The page names the same container for the stool culture and the parasite test: visitors are asked to tell the laboratory which test they have.
- Left out: undated totals (consultations, patients, number of doctors and of analyses), the ISO standard named in the questionnaire, doctors who are no longer in the current list.

## Still needed from the clinic

- How to book; documents for insured patients; address and hours of the Făget collection point.
- From when the timetable and prices are valid (both undated; every page asks visitors to phone first).
- Doctors and hours for neurologie and alergologie, hours for medicină internă.
- Current list of private insurers; newer photos (the published ones are from 2013); portraits.

## For the next site

- `src/components/DayPlan.tsx`: one weekday's doctors on a line from 6:00 to 22:00. Useful for any clinic that publishes hours by doctor. The visitor picks the day; nothing is marked as "today", because the timetable is undated.
- `src/blocks/Timetable.tsx`: one real table that stacks per person on phones, with explicit ARIA roles.
- `src/data/site.ts`: a link to a page or section that does not exist fails the build and names it.
- The centre of the clinic's embedded map is not the house itself, so the map shows the street without a marker. Zoom in and read the street names before trusting such coordinates.
- A photo with other companies' leaflets at one edge can be linked and cropped with CSS (`object-position`), without a copy.
- A long flat dropdown (12 doctors) read across its two columns. `data-flat` with `--rows` in `SiteMenu.tsx` and `site-menu.css` makes it read down the first column, then the second.
- The gallery publishes no captions: rooms are described by what is visible, not by specialty.
