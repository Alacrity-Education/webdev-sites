# cargosfera

CARGOSFERA SRL, Timișoara: express, groupage, ADR and temperature-controlled road freight.
Source: https://cargosfera.ro/ (one page, Romanian only), read on 23 December 2026.

## Original menu and where each item went

The menu is flat, with four sections of one page. Labels and order are kept.

| Original | Here |
| --- | --- |
| Intro (`#top`) | `/` |
| Servicii (`#servicii`) | `/servicii`, with `#expres`, `#grupaj`, `#adr`, `#frigorific` |
| Evenimente (`#evenimente`) | link in the footer, between Servicii and Contact, to that section of the official site |
| Contact (`#contact`) | `/contact`; the message form is linked, not copied |
| LinkedIn icon | link in the footer (not requested, so unchecked) |

## Choices

- The first screen is our own drawing: four vehicles at one scale (`src/components/Vehicles.tsx`), each a link to its service.
  Their colours are CSS variables, so the same drawings work on amber, graphite and white.
- Capacities stay with the service they are published for: 1–8 pallets and 1.5 t for express, 1–33 pallets for groupage,
  1.5 t, 3.5 t and 20 t for ADR.
- Transit time (24 h) and CMR cover (50,000 euro) carry a request to confirm by phone and are not on the home page.
- Logo traced to SVG from the published PNG, in its own colours; it needs a dark ground, so the header is graphite.
- No photos.

## Placeholders on the pages

- `/servicii`: countries and routes served.
- `/contact`: opening hours, address of the transit warehouse, CUI, trade register number.

## Questions for the company

- Which photos of your own vehicles may be used?
- Do the 24 h transit time and the 50,000 euro CMR cover apply now?
- Which countries and routes do you serve?
- Is there a working address besides the registered office?
- Which transport exchange does the number 139284 belong to?

## For the next site

- `site-menu.css` works with a 900 px breakpoint when the menu has three short items and the phone button stands outside it.
