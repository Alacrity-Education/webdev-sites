# doczygranit

Stone workshop in Miercurea Ciuc: gravestones, countertops, stairs, plaques, monuments, sculpture. Source: https://doczygranit.ro/ (Romanian and Hungarian), read on 23 December 2026. No `robots.txt` (404), no terms page.

## Original menu and where each item went

| Original (RO / HU) | Here |
| --- | --- |
| despre noi / cégbemutató | `/despre-noi`, `/hu/cegbemutato` |
| produse / termékek, eight groups | dropdown "Produse"; `/produse` has the eight tiles in the order of the original overview, the dropdown keeps the order of the original submenu; one page per group |
| marmura / márvány: classic, extra, extra plus | dropdown, `/marmura#classic`, `#extra`, `#extra-plus` |
| granit / gránit: classic, extra, extra plus | dropdown, `/granit#…` |
| feedback / visszajelzés | `/contact#feedback`: opens an e-mail, because there is no form server here |
| contact / elérhetőség | `/contact`, the highlighted button |

## Decisions

- The logo is traced from the published picture (threshold on a 16 times enlargement, then `potrace`). The outline of its black block frames the first photograph (`--cut` in `globals.css`), and its red diamond marks list items. Nothing else is decorative.
- The first title is the company's motto, in each language.
- Galleries show the company's 400 px copies in rows of equal height, uncropped; the viewer opens the large file.
- Two pictures in `public/images/` are copies cropped to the countertop.
- Gravestones: eleven of our own reduced copies in `public/images/monumente/`, with names, dates and portraits blurred beyond reading. Never link or commit an unblurred gravestone photo, and use no family name as a file name.
- Gravestone captions give the stone only.
- Designers and bronze casters of the public monuments are credited in the captions, as the company does.
- Map: OpenStreetMap data from `api.openstreetmap.org/api/0.6/map.json` (3 by 3 km), drawn as SVG. It marks the street, not a house.

## For the next site

- To blur names: shrink the picture to 1/26, enlarge it again and use it inside the marked areas only, with the soft edge outside them. Then look at every copy at full size, also at the stones in the background.
- Rows of uncropped photos need no script: `flex: ratio 1 calc(ratio * height)` on each item, `aspect-ratio` on the frame, and `::after { flex: 1000 }` for the last row. Below 700 px two columns of squares work better.
- `pgrep -f name` in a waiting loop finds the loop's own shell and never ends. Wait for a "done" line in the log instead.

## Questions for the owner

1. What are the opening hours of the workshop? (placeholder on the contact page)
2. Are both mobile numbers in use, and is one of them preferred for offers?
3. Which stone samples are in stock now, and which are available to order?
4. Which stone is the gravestone with the rounded top and carved cross made of? (shown without a caption)
5. Where does the monument by Gergely István and Bocskay Vince stand, and what is its title?
6. From which quarry is the grey andesite of the busts of Saint Ladislaus and Bishop Jakab Antal?
7. Who are the persons in the photographs, and may they be named?
8. Are there photographs of newer work?
