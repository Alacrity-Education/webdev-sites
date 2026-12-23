# transilvaniapost

Redesign prototype for Transilvania Post, regional courier, Cluj-Napoca and Timișoara. Source: https://transilvaniapost.ro/, read on 23 December 2026. Romanian only, like the original.

## Original menu and where each item went

The original menu is one flat column of six items, without groups. Same labels and order here.

| Original | Here |
| --- | --- |
| Acoperire | `/acoperire`: map redrawn with the 23 towns, the three delivery services, towns by county |
| Servicii | `/servicii` |
| Tarife | `/tarife` |
| Contact | `/contact` |
| Cariere | `/cariere` |
| Despre noi | `/despre-noi`, with company data and events |
| Top bar: EasyAWB | last item in the menu, link to the company's app |
| Urmărire expediție | highlighted button, link to the official `/awb` page |
| Evenimente (list on the coverage page) | `/despre-noi`: cups of 2013, 2015, 2016. Romanian Open Squash 2014 is left out: its page has no content |
| Holiday schedule on the home page | home page and `/contact`, disappears by itself after 8 January 2027 |
| Footer documents, ANPC links | footer, external links. The link to the EU online dispute platform is left out: the platform was closed in 2025 |
| General terms (PDF) | external link, and a short version on `/conditii` |

## Open placeholders

- Pickup cut-off time, Saturday work, address in Sibiu (box on `/contact`).
- Price of redirecting a parcel and of the Prima Oră service: "sunați".
- Dates of the price list and of the job notice are not published: the pages ask visitors to confirm by phone.
- No photographs of the company's vans, depot or people are published. The home page shows the company's own greeting card, linked, only together with the holiday schedule.

## Official pages that differ

- Delivery times: the pages list Prima Oră, 24 and 48; the general terms list Express (12, 24, 36 hours) and 2 working days. Shown separately, with a request to ask.
- Size: the price page has a rule for parcels over 2 m; the general terms allow at most 120 cm and 31,5 kg. Both shown.
- București is in the general terms but not on the map. Said on `/acoperire`.
- Tracking: the pages offer electronic tracking and a tracking page; the general terms word this differently. The site links to the tracking page. To be confirmed by the company.

## For the next site

- The bat was traced from the letterhead of a PDF (`pdfimages`), much larger there than in the web logo. The missing wing tip came from the small logo.
- County outlines: Nominatim, `county=<name>&polygon_geojson=1&polygon_threshold=0.004`, one request every 1.5 s. The outlines are in `public/brand/judete.svg`, drawn with `<use>` so CSS sets the colours. A town with a common name needs the county too: "Sfântu Gheorghe" alone returned a village in another county.
- A label drawn across a county border stays readable with `paint-order: stroke` in the colour of the land.
- On a map, check that each name is nearest to its own dot. "Odorheiu Secuiesc" first sat beside the dot of Sighișoara. Long names can go on two lines (`lines` in `content/coverage.ts`).
- The example on `/tarife` is our own calculation from the published rule, and says so.
- Structure borrowed from alitrans (Shell, Bits); no text, facts or colours.

## Questions for the company

- Which parcels over 50 × 70 × 120 cm or 31.5 kg are accepted, and at what price?
- Which delivery times apply: Prima Oră, 24 and 48, or Express 12, 24 and 36 of the general terms of 30 October 2024?
- Is București served? The terms include it, the map does not.
- What is the schedule on 1, 6 and 7 January 2027?
- From which date do the tariffs apply? They were read on 23 December 2026.
