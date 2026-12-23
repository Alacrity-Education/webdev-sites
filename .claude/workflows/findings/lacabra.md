# lacabra

Redesign prototype for La Cabra and CabraWorld Promotion SRL (goat sector, Romania), read on 23 December 2026.
Official site: http://lacabra.org/. Spanish only, 23 pages. Plain CSS and own blocks; the page skeleton was borrowed from `site/scalaevents`.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Novedades: De la web | `/novedades` |
| Novedades: Del sector (12 months) | `/novedades#del-sector`, twelve links to the official pages (press articles) |
| Publicaciones: Revista La Cabra | `/revista`, all nine numbers with cover, contents and PDF link |
| Hemeroteca (1 to 7), Archivo digital (8 on) | `/revista#hemeroteca`, `/revista#archivo-digital` |
| Publicaciones: Propias | `/publicaciones` |
| Publicaciones: Artículos técnicos | `/articulos-tecnicos`, 30 PDF links in five groups |
| Instalaciones: Granjas, Queserías, Plantas de envasado | `/instalaciones`, three sections |
| Caprichos: Chistes de cabras | `/caprichos#chistes`, links to the official pages and PDF |
| Caprichos: Recetas de autor | `/recetas` and one page for each of the seven recipes |
| Caprichos: Colección de recetas caprinas | `/recetas/coleccion`, the 125 titles and the PDF |
| Información: Forum La Cabra | `/contacto#foro`, placeholder for the address |
| Información: Enlaces | `/contacto#enlaces`, link to the official list |
| Información: Contáctenos | `/contacto`; e-mail and phone instead of a form |
| CabraWorld (banner on the front page, own menu of six groups and 22 pages) | Menu group "CabraWorld" with the same six groups; pages `/cabraworld`, `/cabraworld/consultoria`, `/misiones-comerciales`, `/proyectos`, `/ferias`, `/representaciones`, one section for each original page |

Not carried over: Estadísticas, the banner of another organisation, and the pages Servicios and Productos about the former sale of milk products.

## Open placeholders and questions for the owner

- Which postal address and telephone hours apply now?
- Is +40 727 60 11 65 the number to show, and which e-mail addresses should visitors use?
- Which services are offered today, in Romania and elsewhere? The texts are from 2006 and are shown with that year.
- Should the forum come back, and at which address?
- Are larger photos of farms, dairies and goats available? The published ones are 260 px wide.

## Decisions

- First screen: the nine covers of the magazine on a shelf, each a link to its number. No large photo is published.
- Colours: brown from the goat's head, yellow-green from the bar of the site, red only for the name. Font: Cabin.
- The goat's head is redrawn as SVG from the cover of the recipe book (`src/components/Logo.tsx`).
- Photos are converted copies in `public/images/`: the originals are only on `http://`. Covers are drawn from page 1 of the PDFs. The herd on the front page is from number 1 of the magazine and is credited to it. The note that allows reproduction with the source named is printed in numbers 5 to 9.
- PDFs stay on the official site and are linked. All 43 were requested once and open.
- Texts of the period are in the past tense with the year; services carry a request to phone first.
- The health statements about goat milk are not repeated; the articles on that subject are linked under their own titles.

- Installations are ordered at jgonzalez@lacabra.org, the address published for them; the phone is given as CabraWorld's.
- The contact page names the head office of 2006 by city and sector only, and asks visitors to phone for the current address.

## For the next site

- Old pages may open PDFs with `onClick="MM_openBrWindow('...')"` while `href` points to the page itself. Take the address from `onClick`.
- Magazine PDFs hold larger photos than the pages: `pdfimages -all`, then look at the size and at whose photo it is. Scanned pages can be cut into strips; then use `pdftoppm`.
- Six short menu items, a logo of 180 px and a phone button need 1270 px; at 1180 px the button left the screen while `menu-test.mjs` passed.
- `SiteMenu` with six headings: `.sm-panel[data-long]` with three columns shows 22 links without scrolling.
- In the footer, a menu heading with links of its own becomes one link to their page (`flat` in `src/Footer/Component.tsx`).
