# celena

Redesign proposal for Celena, Piatra-Neamț: windows and doors from REHAU profiles, blinds, shutters, garage doors.
Source: https://celena.ro/ (Romanian only), read on 23 December 2026. No terms page; the footer has a plain copyright line. No notice of a move.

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

## To be supplied by the firm

- photos: door models, showrooms, works, production
- opening hours of the head office and both showrooms
- aluminium systems, sliding doors, facades, winter gardens, terraces, shutters (obloane): models and technical data
- number and validity of the passive house certificate (Geneo PHZ) and of the CE and ISO certificates mentioned on the dealer page
- conditions of the free transport, delivery times, conditions of the 5-year guarantee
- company registration data

## Choices where the pages differ

- Second phone of the head office: 0736 644463 stands beside every page, 0744 881777 only in the text of the contact page. The first is used.
- Geneo saves up to 76% on its own page and 80% in a short text about a tower in Freiburg. 76% is used, with its comparison base.
- Exterior sills: widths of 110 and 210 mm; the general list says up to 450 mm. Both are shown, each in its place.
- Insect screens: glass fibre in most places, carbon fibre once. Glass fibre is used.
- REHAU's own offers to its partners and general market remarks are left out.
- The 5-year guarantee is published only for condensation between the panes, so it is mentioned only there.

## For the next site

- Without photos: one drawing style (white joinery, navy outline, one green part) covers the first screen, the cards and the share image.
- Profile systems can be drawn from their figures: depth to one scale and the number of chambers (`Profile` in `Art.tsx`). Say that the shape is simplified.
- The first screen repeats the arched window of the firm's logo.
- Read `robots.txt` for closed folders before the first page is opened in a browser: a page load also requests its pictures.
- Join phone numbers written inside a sentence too, not only those in lists: they broke over two lines at 320 and 375 px.

## Questions for the company

- Which other products are made today, besides those with their own page? What are the aluminium systems?
