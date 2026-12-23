# inventoartdesign

Invento Art Design SRL, București: worktops, reception desks and furniture in Corian.
Source: https://www.inventoartdesign.ro/ (read 23 December 2026). No robots.txt (404) and no terms page.

## Original menu and where each item went

- Home: `/`
- Despre noi: `/despre-noi`
- Materiale: `/materiale`, first item in the dropdown
  - side list "Categorii materiale": Corian `/materiale/corian`, Gama de culori `/materiale/culori`, Specificatii tehnice `/materiale/specificatii-tehnice`
  - side list "Cataloage chiuvete" (Corian, Montelli): `/materiale#cataloage`, links to the official PDF files
- side list "Produse": dropdown "Produse", six pages under `/produse/`
- Aplicatii si Galerie: dropdown
  - "mai multe proiecte" on the home page: `/proiecte`, 23 works, one page each
  - six galleries: `/galerie`, one section each, with a link to the full gallery
- Intretinere si garantie: `/intretinere-si-garantie`
- Contact: `/contact`, the highlighted button; the form is linked on the official site
- Footer, Prelucrarea datelor personale: link to the official page

## Open placeholders

- Contact: opening hours, delivery and assembly area, registered office, registration data.
- Produse: prices, lead time, transport and assembly.
- Întreținere și garanție: the company's own warranty terms.

## Choices

- Photos under `userfiles/proiecte` are the company's works and are used on the home, project and product pages.
  Photos under `userfiles/galerie` are shown as presentation pictures, with a note, never as works.
- Four works have a date (2011-2013). Photos with a date printed in the picture are left out or cropped.
- The palette has 48 colours. Question: is it the current one? Colour names in project texts are matched to it: "Pearl Grey" is Pearl Gray.
  Question: can the company send samples of Diamond Blue, Antracite, Dove, Elegant Grey and Translucent White?
- The 10-year limited product warranty is the manufacturer's, from the linked catalogues (files created in 2007 and 2009).
- The technical table keeps the company's note about its source.

## For the next site

- Works as data: `content/projects/*.json` with products, materials and colours. Cards, product pages, the filter and
  "colours seen in works" are all drawn from it (`src/blocks/Projects.tsx`, `src/blocks/Colours.tsx`).
- `src/blocks/Specs.tsx`: a six-column table that becomes a stacked list on phones. In a cell with `display: grid`,
  wrap text that contains `<sup>` in one element, or each part becomes its own grid cell.
- A header icon next to a long menu needs `flex: none`, or it shrinks to a dot.
- Upright photos that take two grid rows leave holes unless the cells add up. `src/components/Photos.tsx` counts the
  cells first and keeps the grid even when they do not.
- "în" before "o" becomes "într-o": check labels put together from a count ("într-o lucrare", "în 3 lucrări", "23 de proiecte").
