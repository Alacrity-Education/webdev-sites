# envirotech

Redesign prototype for S.C. ENVIROTECH S.R.L., environmental services and absorbent materials, Constanța.
Sources, in Romanian: https://envirotech.ro/ (`index.html`, `produse.html`, `servicii.html`, `contact.html`, `gallery1/`, `gallery2/`).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă | `/`: phone lines, products, services, about the firm |
| Produse (12 products in a side list) | `/produse`, one section per product; the dropdown has four groups |
| Servicii (6 services in a side list) | `/servicii` leads to three pages: `/servicii/inchirieri` (toilets, washbasins, urinals, fences and events), `/servicii/vidanjare-si-apa` (cesspool emptying, drinking water), `/servicii/reconstructie-ecologica` (from the home page) |
| Galerie (Produse, Servicii) | `/galerie`, the same two groups and order |
| Parteneri, Noutăți, Carieră | listed in the "De completat de firmă" box on `/contact` until the firm sends the content |
| Contact | `/contact` |

## Decisions

- Each phone number stands beside what the firm uses it for. Services without a number of their own lead to the secretariat.
- The table "Unde este poluarea?" on `/produse` sorts the products by the uses in their own descriptions.
- The environmental permit is shown with its number and dates, and visitors are asked to phone for the documents in force.
- Photos are linked. The largest are 480x360, so the first screen is split and no photo is shown much larger than its file.
- Motif: the floating boom from the firm's photos, drawn as an SVG line under the first screen and on top of the footer (`src/components/Boom.tsx`). `vector-effect: non-scaling-stroke` keeps its floats the same size at every width.
- The logo is redrawn flat as an SVG from the drop in the green disc.
- Code started from `corpsolclean` (skeleton). New blocks: `Products`, `Situations`, `Cards`, `Feature`, `PhoneList`, `Gallery`, `Address`.
- Five short menu items and a phone button fit in one bar from 1024 px.

## Placeholders on the pages

On `/contact`: opening hours and a number for urgent interventions, service area, tax code and trade register number, partners, news, open jobs.

## Questions for the firm

- Which phone numbers and e-mail addresses apply now, and is there a number for urgent interventions?
- Is toilet rental in Galați still offered?
- Which environmental permit, sanitary approval and transport authorisations are in force?
- Which products and pack sizes are sold now? Which absorption capacity applies to PETROABS?
- Which area does the firm serve?
- Are fences rented on their own, or only as part of an event?
- Are larger original photos and a logo file available?
