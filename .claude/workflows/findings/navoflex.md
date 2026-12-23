# navoflex

Redesign prototype for Navoflex (SC NAVOFLEX SRL), wood repair and sanding supplies, Reghin, Mureș county.
Source: https://www.navoflex.ro/ (Romanian, read on 23 December 2026). Eight pages here.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă | `/` |
| Produse Navoflex | First entry of the dropdown "Produse Navoflex": `/produse-navoflex` |
| Side list: Ceară și praf pentru reparat noduri | Same dropdown: `/ceara-si-praf-pentru-reparat-noduri` |
| Side list: Produse șlefuit canturi | Same dropdown: `/produse-slefuit-canturi` |
| Side list: Alte produse de șlefuit | Same dropdown: `/alte-produse-de-slefuit` |
| Side list: Promoții | Bar: `/promotii` |
| Produse Noi | Bar: `/produse-noi`, one section per Mirka product |
| Contact, "Date Contact" box, Contactează-ne | `/contact`, footer, red band on every page; the contact form is a link to navoflex.ro |
| Footer: Livrare gratuită, Returnare produse | `/contact#livrare-si-returnare` |
| Footer: Despre noi, Informații | Company details on `/contact` |

## Open placeholders

- Opening hours (`/contact`).
- Pack sizes and prices for wax, powder and paste.
- Diameters and grits of the hook-and-loop discs.

## Questions for the company

- Does the Flexy Sanding offer of 1500 EUR + TVA apply now, and until when?
- On what conditions do free delivery over 100 lei and returns within 30 days apply?
- Which Mirka products can be ordered now?
- What motor type does the Mirka DEOS sold here have? The page leaves it out.
- Which Thermelt shades are in stock?
- Is the fax number still used?
- Is there a text about the company for an "about" section?

## Sources and choices

- Spelling "Thermelt", as in the brand logo. Shade names and temperatures come from the colour chart picture `7_thermelt.jpg`; names are translated, codes kept, and the drawn colours are sampled from it.
- Price, delivery and returns always stand beside a request to phone first.
- First screen: a drawing (`public/lemn.svg`), wood grain around a knot, with the knot as the sanding disc of the logo. The grain lines are streamlines around a circle, y(1 − R²/r²) = constant.
- Logo redrawn: letters traced, disc and underlines as geometry.
- Photos are linked from navoflex.ro. One changed copy, `public/images/aspirator-mirka.webp`: the warranty badge in the corner was cleared. Question for the company: which warranty applies?

## Notes for the next site

- Photos of 170 to 300 px: a heading column of 17rem and three tiles of about 270 px fill the page without enlarging them. `src/blocks/Tiles.tsx`, `Product.tsx`, `Steps.tsx`.
- Five menu items and a phone button need a 1100 px breakpoint, not 1024.
- A drawn SVG can carry its own short animation and `prefers-reduced-motion` rule inside an `<img>`.
