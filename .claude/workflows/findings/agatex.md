# agatex

Redesign prototype for AGATEX Timișoara, wood and metal products. Source: https://agatex.ro/, read on 23 December 2026. Romanian only, like the original.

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
| Pages in the site map only: dowels, PVC pipes, fittings, packaging | dowels on `/lemn/piese-strunjite`; plastics on `/mase-plastice`, linked from "Despre noi" and the footer |
| Newsletter and contact forms | left out: phone, e-mail and links to the order buttons on agatex.ro instead |

## Placeholders to fill

- Opening hours.
- Lead time, transport, fitting, payment and warranty.
- Windows and blinds: sizes, models, photos of finished work.

## Choices about facts

- Three prices are published without a date (coffee table 400 lei, luggage rack 100 lei, coat stand 150 lei). Each is shown with a request to confirm by phone.
- The coffee table is 110 × 70 × 48 cm in its description, and 50 × 80 cm in the order option that carries the price. Both are shown, the price beside its own size.
- Plastics are described on "Despre noi" but are no longer in the menu: the page asks visitors to phone for what is available.
- Left out as old or undated: share capital in old lei, the export percentage, the director's name.
- Left out as unclear: the length and moisture figures for dowels.
- The address is written as "Stan Vidrighin nr. 18", without the kind of street. The map on the contact page says "Calea Stan Vidrighin", so the pages say that; the crossing with Strada Cerna comes from the same map.

## For the next site

- `src/components/Gallery.tsx` works out rows of equal height for a mix of portrait and landscape photos, with nothing cropped and no photo left alone at the end.
- Photos are linked at 850 × 565 px. The hero shows its photo on a little more than half of a wide screen, so that it stays sharp.
- One series of stair photos was taken in a shop full of other brands' goods. Only a detail without goods is used.
- The logo exists only at 207 px wide. It has straight edges, so it was redrawn by hand as SVG over an enlarged copy.
- `nominatim.openstreetmap.org/robots.txt` closes `/search` to all robots: do not look up addresses there. Read it before the first request.
