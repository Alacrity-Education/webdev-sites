# apazol

Source: https://apazol.ro/ (Romanian only, 13 small pages), read on 23 December 2026. No `robots.txt` (404), no terms page;
the footers carry only a copyright line with "Toate drepturile rezervate". No notice of a newer website.

## Original menu and where each item went

The original menu is flat, so this one is too. Same order and labels.

| Original | Here |
| --- | --- |
| HOME | `/` |
| DESPRE | `/despre` |
| DESPRE > Conducere (link in the page) | `/despre#conducere` |
| SERVICII | `/servicii` |
| SERVICII > transport, agregate, excavatii, interventii (links in pages) | `/servicii#transport`, `#agregate`, `#excavatii`, `#interventii` |
| CERTIFICĂRI, with ISO 9001 and OHSAS 18001 | `/certificari` |
| PORTOFOLIU | `/portofoliu`; its quality objectives are on `/certificari` |
| CONTACT | `/contact`, the button in the bar |
| Noutăți (link in service pages, two items from March 2011) | left out: they only announce the website and Apazol Services |

## Open placeholders

- Opening hours and a phone number for breakdowns outside them.
- List of plant for hire, prices, area served.
- Certificates valid today and transport licences.
- Not marked on the pages: a large photo of the company's own vehicles, dated works, current clients.

## Choices between official pages

| Subject | Values | Used here |
| --- | --- | --- |
| Goods transport | home 0-70 t; services 0-30 t general and up to 80 t oversize; transport page 3.5-14 t and 8-19 europallets | the services page; makes, 3.5-14 t and europallets stand under palletised goods |
| Aggregates | home 0-24 m³; services 18-20-24 m³; aggregates page 0-40 t | the services page |
| Tracked excavators | services 3.5-50 t; excavations page 14 t | the services page |
| Cranes | services 10, 18, 35 t; excavations page 10 t with a 15 m boom | both, they agree |
| Berceni | about page no. 568 B (base); interventions page Str. Prof. Voicu Ion no. 658B (Apazol Services) | each as published |

- The services page is the most complete. Its figures are shown under a request to phone first; the front page has none.
- Pipe works are done by Apazol Services SRL, a company of the same group. The pages say so.
- Rental stands only in the scope of the certificates and in the text about them.
- Both TÜV certificates ended in March 2017. They are shown with their dates and linked, not copied: their margin reserves reproduction.
- Clients are grouped by service, from the service pages. Mayr Melnhof Packing Romania is only in the general list. "Korsnan Packing" and
  the village name "Zalhana" are kept as published.
- Left out: names and mobile numbers of managers, bank accounts.

## Photos and look

- The four photos of work are linked. They are 250 x 95 px, so they stay at that size. The larger pictures on the site are composites or
  cut-outs of vehicles and are not used.
- The first screen is our own drawing: a cut through the ground with a tipper, an excavator and the uncovered pipe. It shows the three
  trades at once. The same ground and pipe return as a thin line under inner page titles.
- Blue comes from the site and the logo; the mark is a redrawn version of the road in the logo. Type: Sofia Sans.
- `public/brand/apazol-trans.png` is a screenshot of the drawing.

## For the next site

- Drawings that must line up with a full-width band: give all of them one CSS unit (`--u`) and size everything with `calc(n * var(--u))`.
- With small photos only, a list with the photo at its natural size beside each title looks better than enlarged cards.

## Questions for the company

- Is equipment rented out, and which? The pages only ask visitors to phone.
