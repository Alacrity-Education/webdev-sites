# cazmetal

Source: https://cazmetal.ro/ (one page, Romanian only; no `robots.txt`, no terms page). All facts and photos come from it.

## Original menu and where each item went

The original menu is flat, so this one is too, with the same order and labels.

| Original | Here |
| --- | --- |
| CAZMETAL (wordmark, top of the page) | `/` |
| Despre noi | `/despre-noi` (text, mission, ISO certificate) |
| Clienti | `/despre-noi#clienti`, also on the front page |
| Servicii, six tabs | `/servicii`, one row per tab; "confectii metalice" is `#confectii-metalice` |
| "Ceea ce facem" (no menu item): mission; projects, documents, design, optimisation, prices | `/despre-noi`; `/servicii#proiectare` |
| Produse, two lists | `/produse#confectii` and `/produse#depozitare` |
| Galerie | `/galerie` |
| Contact | `/contact` |

The button "Cereți ofertă" leads to `/contact#oferta`: phone and both e-mail addresses. No form.

## Open placeholders

- Opening hours (`/contact`).

## Questions for the company

- When is the workshop open for visits and deliveries?
- Which quality certificate is in force, for which activities and until when?
- Are the working sizes still right (cutting, milling, grinding, bending, rolling, pressing)?
- Which sizes can be turned?
- Are the thickness and length for bending (5 × 2000 mm) and rolling (15 × 2500 mm) meant for steel sheet?
- Which clients may be named today, and how should their names be written?
- Which of the two e-mail addresses should receive requests for offers?
- Which newer photos of your own work may be shown?
- Is the map point (45.124740, 25.742459) the entrance visitors should use?

## Choices to confirm with the company

- The text says "din anul 2000" instead of a number of years.
- Romanian letters added; client names written in their usual form.
- The wordmark is redrawn as SVG from its typeface, Bebas Neue, which is also the heading font.
- Service pictures are not used; the photos show products and installation work.
- Cropped copies in `public/images/`: the building, one handwheel, one chute, the share picture. All other photos are linked.

## For the next site

- `src/blocks/Thickness.tsx` draws the largest sheet thickness per cutting method at one scale: a height in `calc(var(--mm) * var(--unit))`.
- `src/components/Hero.tsx`: a flat colour plate with one corner cut by `clip-path`, over the photo on the front page, a band elsewhere.
- `src/blocks/Catalog.tsx`: many products on one page, with an index of links, and photo columns chosen by the number of photos so that no row ends in a gap.
- For a one-page source, `/page#section` items work in `SiteMenu` and only the right one is marked as current.
