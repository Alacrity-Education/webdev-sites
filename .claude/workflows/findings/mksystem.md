# mksystem

Redesign prototype for MK SYSTEM SRL (M&K System), roofing materials and works, Satu Mare. Source: https://mksystem.ro/ (Romanian only), read on 23 December 2026. No terms page.

## Pictures

`robots.txt` leaves the pages open but closes `/images/`, `/cache/` and `/templates/`, where every photo, the logo and the stylesheet are. Nothing there was opened, linked or copied. All drawings are ours (`src/drawings/`), the name is live text and the colours are our choice. The photo gallery is one link to the company's own Referințe page; the metal tile, halls and sheet metal pages each link to the company's page with photos of the models.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre noi (home page) | `/#despre-noi`: text and suppliers, on the home page as in the original |
| Produse (six tiles, six pages) | dropdown: `/produse`, then the six pages in the original order |
| Referinte (gallery) | `/referinte`: named works, link to the gallery |
| Servicii (Depozit, Montaj) | `/servicii`, sections `#depozit` and `#montaj` |
| Contact | `/contact`; form and mobile numbers linked on the official page |
| Promotii (five tiles) | `/promotii`: Lindab and Velux. Fakro, Tegola and Panouri are left out. Question: what are their offers? |

## Open placeholders

- Logo and brand colours; photos of works, with building, place and year.
- Opening hours of the warehouse.
- Fiscal code and trade register number.
- Years and conditions of the Tegola guarantee; conditions of the 30-year guarantee for the Lindab gutters.
- Dates of the promotions; area covered by free measuring and free transport.

## Questions for the company

- Is the warehouse on "str." or on "B-dul" Lucian Blaga? The contact page is used.
- How should the name be written: "M&K System" or "MK SYSTEM"?
- What is the profile height of Prima 35/40? It is left out here.
- Who makes Prima, Goodlock, Maxima and Smart? They stand under "Alte modele".
- Which building is in each gallery photo? The named works stand on the metal tile page.
- Does the company sell fencing products?

## Notes

- Code started from `geoconstruct` (page reader, sections, menu, footer) and `autonomconstruct` (`Table`). New: `drawings/Scene` (house and hall with product names), `drawings/index`, blocks `Profiles` and `Columns`.
- `Profiles` draws gutters and pipes to one scale from their published sizes. The page calls the drawings orientative. Question: how deep is the rectangular gutter? The light beams have only a range of heights, so their sections are not to scale.
- Below 1152 px the names in the scene become lists under the ground line. `preserveAspectRatio="xMidYMax slice"` with a flatter CSS `aspect-ratio` cuts off the empty sky without a second drawing.
- An SVG that shows only a drawing needs its text outside, in HTML: names over the scene keep their size at every width.
