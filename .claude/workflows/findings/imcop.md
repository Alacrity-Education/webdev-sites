# imcop: IMCOP SRL, concrete roof tiles

Source: https://imcop.ro/ (read 22 December 2026). Language: Romanian only. Footer: standard "all rights reserved" line, no terms page.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home (same text as Companie) | `/` in short, `/companie` in full |
| Companie | `/companie` |
| Produse: Clasic, Avantaj, Accesorii (each with Descriere, Culori, Caracteristici) | dropdown "Produse": `/produse`, `/produse/clasic`, `/produse/avantaj`, `/produse/accesorii` |
| Produse, "Catalog" (five PDFs) | `/documente` and at the end of each product page |
| Informații tehnice | `/informatii-tehnice` |
| Parteneri (map, by county, paged) | `/parteneri`, address of a county: `/parteneri#cluj` |
| Reprezentanți zonali (map) | `/reprezentanti-zonali`, and beside the partners of each county |
| Contact | `/contact` |
| Noutăți (hidden in the original, empty) | dropped |

## Choices between sources

- Minimum slope: 22° in the warranty certificate and the 2017 leaflet, 15° on the technical page. Both are shown; 22° is the main value.
- Factory street number: 56 (Contact page, 2021 declarations). The certificate and the leaflet have 1; the contact page says so.
- Accessory weights: product pages and 2021 declarations, not the 2017 leaflet.
- Avantaj colours: the page announces eight and shows six; both are said.
- Only in the 2017 leaflet, marked so: the Solzi profile, finishes, pallets, ridge clip, metal snow guard, the two general e-mail addresses.
- One partner appears twice in the list for Mureș; it is shown once. 159 partners.
- Diacritics were added to place and street names in the partner list; company names are as published. E-mail and fax of partners stay on the official list.
- The warranty section also says who checks a claim and what IMCOP pays for, as in the certificate.

## Open placeholders

Prices and delivery; opening hours of the office and the factory; whether Solzi and all finishes are still made; a large photo of a roof.

## For the next site

- No photo was large enough for the first screen, so `src/site/RoofHero.tsx` draws the roof as SVG patterns from the published tile profile. Profile and colour change through `currentColor`.
- A leaflet PDF can hold the logo as vector: `pdftocairo -svg -f 1 -l 1 file.pdf out.svg`.
- `content/globals/map.json`: county outlines (geoBoundaries, simplified), one path per county with its name and slug. Ready for any "choose your county" page. `src/site/CountyMap.tsx` draws it.
- `overflow: visible` on an SVG with `preserveAspectRatio="... slice"` lets a drawing run past its box; check it at tablet width, where it covered the text above.
- `contrast.mjs` reports the hidden names of the colour buttons on the home page; they are for screen readers only.
