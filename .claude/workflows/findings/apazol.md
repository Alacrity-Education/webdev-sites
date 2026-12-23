# apazol

Source: https://apazol.ro/ (Romanian only, 13 small pages), read on 23 December 2026.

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

## Questions for the company

- Opening hours, and a phone number for breakdowns outside them?
- List of plant for hire, prices, area served?
- Which certificates are valid today, and which transport licences?
- A large photo of the company's own vehicles, dated works, current clients?
- Which figures apply to goods transport, aggregates, tracked excavators and cranes? Those of the services page are shown, under a request to phone first.
- Which address in Berceni is used for what? Each is shown as published.
- How are "Korsnan Packing" and the village "Zalhana" spelled?
- Is equipment rented out, and which?

## Choices

- Makes, 3.5-14 t and europallets stand under palletised goods.
- Pipe works are done by Apazol Services SRL, a company of the same group. The pages say so.
- Rental stands only in the scope of the certificates and in the text about them.
- The TÜV certificates are shown with their dates and linked, not copied: their margin reserves reproduction.
- Clients are grouped by service, from the service pages. Mayr Melnhof Packing Romania is only in the general list.
- Left out: names and mobile numbers of managers, bank accounts.

## Photos and look

- The four photos of work are linked and shown at their own size. Composites and cut-outs of vehicles are not used.
- The first screen is our own drawing: a cut through the ground with a tipper, an excavator and the uncovered pipe. It shows the three
  trades at once. The same ground and pipe return as a thin line under inner page titles.
- Blue comes from the site and the logo; the mark is a redrawn version of the road in the logo. Type: Sofia Sans.
- `public/brand/apazol-trans.png` is a screenshot of the drawing.

## For the next site

- Drawings that must line up with a full-width band: give all of them one CSS unit (`--u`) and size everything with `calc(n * var(--u))`.
- With small photos only, a list with the photo at its natural size beside each title looks better than enlarged cards.
