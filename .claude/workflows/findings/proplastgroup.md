# proplastgroup

Redesign proposal for SC PRO PLAST GROUP SRL (Pro Plast Group), maker and fitter of PVC and aluminium windows and doors, Tășnad and Satu Mare.
Source: https://www.proplastgroup.ro/, all 13 pages, read on 23 December 2026. Romanian only, as the original.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` |
| Home, tabs "Forme si culori" and "Intretinere si reparatii" | `/produse/ferestre#culori`, `/produse/ferestre#intretinere` |
| Produse (group) | the same group, with an overview page first: `/produse` |
| Ferestre | `/produse/ferestre` |
| Modele usi | `/produse/usi`; the three catalogues open from the official page |
| Rulouri, Usi de garaj, Jaluzele, Pervaze, Plase insecte, Grile ventilatie, Sticla securizata | a page each under `/produse/` |
| Comparator ferestre | `/comparator-ferestre` |
| Lucrari executate | `/lucrari-executate`; the photos open from the official page |
| Contact | `/contact` |
| Header and footer: Facebook | footer |

## To be supplied by the firm

- the logo as a file (the mark is traced from the site icon, the name is set in type) and photos of the works, with the year of each
- opening hours of the showroom and of the office

## Questions for the owner

- Which Rehau profiles and which aluminium and wood systems are offered today?
- Which figures apply today: Uf of Geneo, air tightness class of Synego 80?
- Within which town is transport free, and what does it cost elsewhere?
- Do the sliding systems and the exterior horizontal blinds have their own technical sheets?
- Is there a guarantee to show, and a usual delivery time?

## Choices

- `robots.txt` closes `/style/` and `/catalog/`. Photos, the full logo and the catalogues are there: they were not opened, copied or linked directly.
- First screen: our own drawing of a house front that carries all nine products, each name a link (`src/components/House.tsx`). On phones the names stand in a list under it.
- `src/components/ProductDrawing.tsx` has one drawing for each product, with the part in question in red, and sections of profiles and glass at true scale from the published thicknesses.
- Colours: the red of the mark (`#963939`) and a pale glass green. Font: Barlow.
- All profile and glass figures live in `content/globals/profiles.json` and `glass.json`; the home page, the comparison and the page about windows read them from there.
- Works are grouped by kind of building; the names are the firm's.
- Page structure was started from `site/oneplast`; no text, figure or colour comes from it.

## For the next site

- A comparison with one row for each product turns into one card for each product on a phone. With one column for each product the phone version is harder to read.
- Names in an SVG stay readable down to about 700 px of drawing width; below that, show a list.
- A menu group with ten links reads better in one column: the two-column grid fills row by row and mixes the order.
- Measure the bar at the exact breakpoint. `menu-test.mjs` jumps from 1024 to 1280 px and missed an overflow at 1120.
