# tehnoland (TEHNOLAND SRL, Urziceni)

Source: https://www.tehnoland.ro/, read on 23 December 2026 (WordPress, about 60 pages, Romanian only).
robots.txt closes only `/wp-admin/`. No terms page; the footer has a plain "all rights reserved" line. No notice of a move.
The sitemap gives a "last modified" date for every page (2014, 2015, privacy page 2018); the site shows these dates.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | logo |
| Utilaje Agricole (opens only) | the same group; new first entry "Toate utilajele" `/utilaje` |
| - Utilaje CLAAS, LEMKEN, AMAZONE, Maschio-Gaspardo | `/utilaje/<brand>` |
| - Utilaje Second Hand | `/utilaje/second-hand` |
| Service: page, Echipa, Activitate, Noutati | `/service`, `#echipa`, `#activitate`, `#noutati` |
| Piese de Schimb: page, Echipa, Activitate, Noutati | `/piese-de-schimb`, the same three sections |
| Vanzari: page, Echipa, Finantari | `/vanzari`, `#echipa`, `#finantari` |
| - Promotii | `/vanzari/promotii` |
| Despre noi: page, Noutati | `/despre-noi`, `#noutati` (links to the two news items) |
| - Politica de confidentialitate | external link |
| Evenimente, Ziua Porumbului 2013 | `/evenimente` |
| Contact | `/contact`; the message form is not copied |
| Side list: kinds of machines by brand | "Mărci și tipuri de utilaje" on the home page, sections of the brand pages |
| 21 machine pages | `/utilaje/<brand>/<machine>` |

## Choices

- Code skeleton from `site/agrimex`; menu from `parts/`, breakpoint 1340 px (seven items, a logo and the phone number).
- Machines are a collection, `content/machines/`; `src/data/catalog.ts` holds brands and kinds. `/utilaje` can be filtered by brand.
- Logo redrawn as a vector: the ring from circle arcs, the letters traced with `potrace`. Its ring is the only motif.
- Machine photos and leaflets are linked. The company's own camera photos (3 to 5 thousand pixels wide) are smaller copies.
- Promotions: no prices, only a request to phone.
- Staff lists and finance partners are not named; only the two contact people of the contact page and the general phone and e-mail.
- The map link is a search for the address; the exact point is to be confirmed by the company.
- Attila: working depth given as "45 cm", as in the list of features and in the leaflet.
- Links to manufacturers lead to their present home pages.

## Open placeholders

Opening hours, area served, postal code, tax and registry numbers, service rates, emergency number, CLAAS models on offer,
second-hand list, current promotions. To confirm by the company: winter inspections, 48-hour delivery by air.

## For the next site

- Coordinates in a contact map can be the generic centre of the town. Compare them with the town's before linking to them.
- WordPress keeps a `-360x240` copy of every main photo; as a second `srcset` entry it makes long product lists light.
- Some product photos have a white margin inside the file and look too narrow in a grid. Choose another one as the first picture.

- One event photo was left out: it shows flags of other exhibitors.

## Questions for the company

- Who is in the service, parts and sales teams today, and which finance partners do you work with?
- What is the hopper volume of the Solitair 8? No figure is shown.
- Is there a leaflet for the EuroDiamant? None is linked.
- Which CLAAS and LEMKEN models are on offer, and under which agreement today?
- Are the machines (February 2014) and the service conditions (December 2014 and February 2015) still current?
- Which events are planned?
