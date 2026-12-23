# celena

Redesign of Celena, Piatra-Neamț: windows and doors from REHAU profiles, blinds, shutters, garage doors.
Source: https://celena.ro/ (Romanian only), read on 23 December 2026.

`robots.txt` closes `/include/`, where all photos are. None is linked, copied or used here, and automatic checks must not request that folder.
Only the logo and the three partner logos come from `/image/`, which is open. The drawings in `src/components/Art.tsx` are ours.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/`, through the logo (the original has eight top items) |
| Produse: Euro 60, Euro 70, Brillant Design, Synego, Geneo, Geneo PHZ | `/produse`, with a comparison table, and a page each |
| Accesorii: Jaluzele, Rulouri, Uși de garaj, Plase insecte, Glafuri | `/accesorii` and a page each |
| Condens | `/condens` |
| Important | `/important` |
| Dealer | `/dealer` |
| Galerie | `/galerie`: the four groups of doors, with a link to the official gallery |
| Contact | `/contact`; the form is linked, not copied. The e-mail link opens with the points of an offer already written |

## Questions for the firm

- Photos: door models, showrooms, works, production?
- Opening hours of the head office and both showrooms?
- Aluminium systems, sliding doors, facades, winter gardens, terraces, shutters (obloane): models and technical data?
- Number and validity of the passive house certificate (Geneo PHZ) and of the CE and ISO certificates mentioned on the dealer page?
- Conditions of the free transport, delivery times, conditions of the 5-year guarantee?
- Company registration data?
- Which is the second phone of the head office: 0736 644463 or 0744 881777? The first is used.
- Does Geneo save up to 76% or 80%? 76% is used, with its comparison base.
- Up to which width are exterior sills made: 210 mm or 450 mm? Both are shown, each in its place.
- Are the insect screens of glass fibre or carbon fibre? Glass fibre is used.

## Choices

- REHAU's own offers to its partners and general market remarks are left out.
- The 5-year guarantee is mentioned with condensation between the panes.

## For the next site

- Without photos: one drawing style (white joinery, navy outline, one green part) covers the first screen, the cards and the share image.
- Profile systems can be drawn from their figures: depth to one scale and the number of chambers (`Profile` in `Art.tsx`). Say that the shape is simplified.
- The first screen repeats the arched window of the firm's logo.
- Read `robots.txt` for closed folders before the first page is opened in a browser: a page load also requests its pictures.
- Join phone numbers written inside a sentence too, not only those in lists: they broke over two lines at 320 and 375 px.

## Questions for the company

- Which other products are made today, besides those with their own page? What are the aluminium systems?
