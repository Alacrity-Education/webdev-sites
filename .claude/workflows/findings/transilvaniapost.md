# transilvaniapost

Prototype for Transilvania Post, regional courier, Cluj-Napoca and Timișoara. Source: https://transilvaniapost.ro/, read on 23 December 2026. Romanian only, like the original.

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
| Evenimente (list on the coverage page) | `/despre-noi`: cups of 2013, 2015, 2016. Romanian Open Squash 2014 is not listed |
| Holiday schedule on the home page | home page and `/contact`, disappears by itself after 8 January 2027 |
| Footer documents, ANPC links | footer, external links. The EU online dispute platform is not linked |
| General terms (PDF) | external link, and a short version on `/conditii` |

## Sources used

- Delivery times: Prima Oră, 24 and 48 from the pages, and Express (12, 24, 36 hours) and 2 working days from the general terms. They are shown separately, with a request to ask.
- Size: the rule of the price page for parcels over 2 m and the limit of the general terms (120 cm, 31,5 kg) are both shown.
- București: `/acoperire` has a note on it.
- Tracking: the site links to the tracking page.

## For the next site

- The bat was traced from the letterhead of a PDF (`pdfimages`), much larger there than in the web logo. The missing wing tip came from the small logo.
- County outlines: Nominatim, `county=<name>&polygon_geojson=1&polygon_threshold=0.004`, one request every 1.5 s. The outlines are in `public/brand/judete.svg`, drawn with `<use>` so CSS sets the colours. A town with a common name needs the county too: "Sfântu Gheorghe" alone returned a village in another county.
- A label drawn across a county border stays readable with `paint-order: stroke` in the colour of the land.
- On a map, check that each name is nearest to its own dot. "Odorheiu Secuiesc" first sat beside the dot of Sighișoara. Long names can go on two lines (`lines` in `content/coverage.ts`).
- The example on `/tarife` is our own calculation from the published rule, and says so.
- Structure borrowed from alitrans (Shell, Bits); no text, facts or colours.

## Questions for the company

- Which parcels over 50 × 70 × 120 cm or 31.5 kg are accepted, and at what price?
- Which delivery times apply: Prima Oră, 24 and 48, or Express 12, 24 and 36?
- Is București served?
- What is the schedule on 1, 6 and 7 January 2027?
- From which date do the tariffs apply?
- How does electronic tracking work for customers?
- What are the pickup cut-off time, Saturday work and the address in Sibiu (box on `/contact`)?
- What do redirecting a parcel and the Prima Oră service cost? The pages say "sunați".
- Can the company send photos of its vans, depot and people? The home page shows the company's own greeting card, linked, only together with the holiday schedule.
