# agatex

Redesign prototype for AGATEX Timișoara, wood and metal products. Source: agatex.ro. Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | logo, `/` |
| Despre noi | `/despre-noi` |
| Linia de productie | `/linia-de-productie` |
| Produse (opens the LEMN page) | "Produse" dropdown with the original's two groups, Lemn and Metal |
| LEMN (left column) | `/lemn` |
| LEMN > Scari de interior (8 products, 2 list pages) | `/lemn/scari-de-interior`, grouped by structure: metal, wood, cladding |
| LEMN > Parchet, lambriuri, pardosele | `/lemn/parchet-lambriuri-pardoseli` |
| LEMN > Piese strunjite, finisate si lacuite | `/lemn/piese-strunjite` |
| LEMN > Mic mobilier, elemente de mobila | `/lemn/mic-mobilier`; the treads listed there are a section of the stairs page |
| METAL and its four categories | `/metal`, one section each; the coat stand is a section too |
| Contact | `/contact` |
| Cere oferta | `/cere-oferta`, the highlighted button |
| Home page box "Ferestre, Rulouri din lemn stratificat" | section on `/lemn` and on the home page |
| Dowels, PVC pipes, fittings, packaging | dowels on `/lemn/piese-strunjite`; plastics on `/mase-plastice`, linked from "Despre noi" and the footer |
| Newsletter and contact forms | phone and e-mail |

## Questions for the firm

- Opening hours?
- Lead time, transport, fitting, payment and warranty?
- Windows and blinds: sizes, models, photos of finished work?
- Prices and sizes of the coffee table, the luggage rack and the coat stand?
- Which dowels and plastic products are made now?

## Choices

- Orders and quotes go by phone and e-mail. No prices are shown: visitors are asked to phone.
- The coffee table has the size of its description, 110 × 70 × 48 cm.
- Dowels and plastics: visitors are asked to phone for what is available.
- The address is written "Calea Stan Vidrighin nr. 18", at the crossing with Strada Cerna, after the firm's map.

## For the next site

- `src/components/Gallery.tsx` works out rows of equal height for a mix of portrait and landscape photos, with nothing cropped and no photo left alone at the end.
- Photos are linked at 850 × 565 px. The hero shows its photo on a little more than half of a wide screen, so that it stays sharp.
- Photos taken in a shop: use a detail without other brands' goods.
- A logo with straight edges can be redrawn by hand as SVG over an enlarged copy.
- `nominatim.openstreetmap.org/robots.txt` closes `/search` to all robots: do not look up addresses there. Read it before the first request.
