# centrulmedicaldrcev

Centrul Medical Dr. Cev, Lugoj: private outpatient clinic with its own laboratory. Source: https://centrulmedicaldrcev.ro/
Romanian only. Code base: armedica's block structure, rewritten.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home (text about the clinic) | `/` and `/despre-noi`; the first menu item is "Despre noi" |
| Servicii > Specialități medicale | `/specialitati-medicale`, with a page each for ORL, pediatrie, gastroenterologie, cardiologie, endocrinologie; the others are sections |
| Servicii > Servicii medicale | `/servicii-medicale` (payment, analyses paid by the insurance house) |
| Medici > 7 names | `/medici` with all 12 doctors of the current list; the six with a biography have a page |
| Laborator | `/laborator` |
| Orar | `/orar` |
| Prețuri > Servicii medicale, Laborator | `/preturi`, `/preturi-laborator` |
| Contact | `/contact`; the form is a link to the official page |
| Sidebar: Specialități | the Servicii dropdown |
| Sidebar: Noutăți | questionnaire linked on `/despre-noi` and in the footer |
| Footer: Galerie foto, Parteneri | `/galerie-foto`, `/despre-noi` |

## Choices

- Every page with a doctor, a day and an hour asks visitors, above the hours, to phone and confirm them.
- Doctors, names and titles follow the doctors' list and the timetable.
- Results are handed out 15:00–16:00, as in the timetable.
- Thyroid ultrasound: "80 sau 100 lei", with a request to ask. COVID test: price by phone.
- The rule for collecting stool samples is quoted word for word.

## Questions for the clinic

- How do patients book, and which documents do insured patients bring? Address and hours of the Făget collection point?
- From when are the timetable and the prices valid?
- Doctors and hours for neurologie and alergologie, hours for medicină internă?
- Between which hours are results handed out? Price of thyroid ultrasound and of the COVID test?
- Current list of private insurers? New photos and portraits?

## For the next site

- `src/components/DayPlan.tsx`: one weekday's doctors on a line from 6:00 to 22:00. Useful for any clinic that publishes hours by doctor. The visitor picks the day; nothing is marked as "today".
- `src/blocks/Timetable.tsx`: one real table that stacks per person on phones, with explicit ARIA roles.
- `src/data/site.ts`: a link to a page or section that does not exist fails the build and names it.
- The map shows the street without a marker. Zoom in and read the street names before trusting coordinates.
- A photo can be linked and cropped with CSS (`object-position`), without a copy.
- A long flat dropdown (12 doctors) read across its two columns. `data-flat` with `--rows` in `SiteMenu.tsx` and `site-menu.css` makes it read down the first column, then the second.
- Gallery: rooms are described by what is visible, not by specialty.
