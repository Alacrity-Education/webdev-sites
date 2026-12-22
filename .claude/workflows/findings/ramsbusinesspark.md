# ramsbusinesspark (RAMS BUSINESS PARK SRL, București)

Built on 22 December 2026 from https://ramsbusinesspark.ro/ (Romanian only).

## Original menu and where each item went

The original has a flat menu. Each property page has its own row of tabs; those tabs became the dropdowns.

| Original item | Tabs | Here |
| --- | --- | --- |
| Home | | `/`, the logo and the footer |
| RAMS Business Center | Prezentare generală, Prezentare tehnică, Galerie foto, Planuri etaje, Contact | `/business-center`, one section per tab; the free areas from "Prezentare tehnică" stand on the floor plans |
| RAMS Industrial Park | Prezentare generală, Prezentare tehnică, Galerie foto, Contact | `/industrial-park` |
| RAMS Residential Dudești | Prezentare generală, Prezentare tehnică, Apartamente, Planuri etaje, Avantaje, Contact | `/residential-dudesti` |
| RAMS Residential Tineretului | Prezentare generală, Prezentare tehnică, Apartamente, Galerie foto, Avantaje, Contact | `/residential-tineretului` |
| RAMS Fitness | Prezentare generală, Galerie foto, Contact | `/fitness`, with "Abonamente" as a section of its own |
| Parteneri | | `/parteneri` |
| Contact details in the footer | | `/contact`, the highlighted button |

The bar leaves out "RAMS" because the logo beside it says it. The names in the headings keep it.

## Open placeholders

- Offices: rent, service charges, areas free now, parking terms.
- Halls: the list of free halls with area, height and rent.
- Flats: prices, which flats are left, price of storage boxes and parking places; nearest metro station for the Tineretului block.
- Fitness: opening hours, aerobic timetable, tariffs valid now, instructors.
- Mogoșoaia project: address, areas, stage, what is for sale.
- Company: office hours, trade register number, tax ID.

## Choices

- No page of the source carries a date. Free areas, tenant names, tariffs, "peste 50 de chiriași" and "44 de unități predate" stand beside a note that says so and asks visitors to phone first.
- General number: 021 255 36 45, the only one that stands both in the footer and on the contact tabs. The Tineretului page uses only 0742 394 248, as the company asks, also in its header (`phone` in the page file).
- The Tineretului page of the source gives "stația Berceni" as its metro station. That needs confirming, so the placeholder quotes it.
- The industrial park page lists two more bus lines (102, 104) than the other pages for the same address. The home and contact pages say so.
- The fitness page gives only the street address. Its photo suggests the ground floor of the Dudești block, but no page says it, so the site does not either.
- Two studio ranges stand on the Tineretului page: 47,80–50,80 m² for sale, and 40,75–48,29 m² from splitting a two-room flat. The site keeps both and says which is which.
- The plan files and the page number the types of two-room flat the other way round. Here they are named by area.
- The fitness instructor and his mobile number are left out, as are promises about results.
- Two pictures of the office building are drawings from the project; the captions say so.
- Changed copies in `public/images/`: two halls and a view from above, each cut from a file with three pictures under each other, and a smaller basement plan. All other photos and plans are linked.
- `public/logo.svg` is traced and redrawn from the company's logo. The lime square behind photos and before list items comes from it.

## For the next site

- A flat menu can hide real groups in the tabs of each page. They make natural dropdowns, and the same list can stand under the first screen as "on this page".
- `src/components/Floors.tsx` draws a building in section: one bar per level, as wide as its built area, the free part in a second colour, each with its plan. Useful for any office building to let.
- Floor plans are often linked at 3000 px and more. Link them with the site's own small copy in the grid (`thumb` in the media file) and open the large one in the viewer.
- Labels such as "Residential Tineretului" need the phone menu below 1376 px.
