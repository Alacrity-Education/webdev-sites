# inventoartdesign

Invento Art Design SRL, București: worktops, reception desks and furniture in Corian.
Source: https://www.inventoartdesign.ro/ (read 23 December 2026). No robots.txt rules (404), no terms page; the footer has a plain copyright line.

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
- Dates come only from stamps on photos or from a project title (2011-2013).
- The palette has 48 colours and no date. Colour names in project texts are matched to it: "Pearl Grey" is Pearl Gray.
  Diamond Blue, Antracite, Dove, Elegant Grey and Translucent White are not in the published palette and have no sample.
- The 10-year limited product warranty is the manufacturer's, from the linked catalogues (files created in 2007 and 2009).
- The technical table keeps the company's note about its source. General fire class is left to that table.

## For the next site

- Works as data: `content/projects/*.json` with products, materials and colours. Cards, product pages, the filter and
  "colours seen in works" are all drawn from it (`src/blocks/Projects.tsx`, `src/blocks/Colours.tsx`).
- `src/blocks/Specs.tsx`: a six-column table that becomes a stacked list on phones. In a cell with `display: grid`,
  wrap text that contains `<sup>` in one element, or each part becomes its own grid cell.
- A header icon next to a long menu needs `flex: none`, or it shrinks to a dot.
- Upright photos that take two grid rows leave holes unless the cells add up. `src/components/Photos.tsx` counts the
  cells first and keeps the grid even when they do not.
- "în" before "o" becomes "într-o": check labels put together from a count ("într-o lucrare", "în 3 lucrări", "23 de proiecte").

## Source notes moved off the pages

Pages speak to visitors, so these notes on sources, dates and open points stand here only (official pages read on 23 December 2026).

- `content/globals/specs.json`
  - Nota firmei: „Datele tehnice au fost preluate de pe site-ul producătorului. Nu ne asumăm eventualele greșeli sau omisiuni.” Rapoartele sunt din 2003–2008; cereți datele actuale înainte de a comanda. [Tabelul pe site-ul oficial](https://www.inventoartdesign.ro/game/1/Corian/specificatii/)
- `content/pages/contact.json`
  - Sunați înainte de vizită: programul nu este publicat pe site-ul firmei.
- `content/pages/despre-noi.json`
  - Firma spune că beneficiile de care se bucură clienții sunt viteza de reacție și atenția către detaliu.
  - Sursa: [pagina „Despre noi” de pe site-ul oficial](https://www.inventoartdesign.ro/despre/)
- `content/pages/galerie.json`
  - Imagini de prezentare de pe site-ul firmei. Lucrările realizate de Invento Art Design sunt la [Proiecte](/proiecte).
- `content/pages/intretinere-si-garantie.json`
  - Sursa: [pagina „Întreținere și garanție” de pe site-ul oficial](https://www.inventoartdesign.ro/intretinere/)
  - Cataloagele DuPont de pe site-ul firmei, din 2007 și 2009, menționează o garanție limitată de produs de 10 ani.
  - condițiile de garanție ale firmei. Pagina oficială are doar sfaturi de întreținere.
- `content/pages/materiale--corian.json`
  - Firma scrie că materialul nu este toxic și că spitalele îl folosesc la recepții, pe pereți și în zone de lucru.
  - Sursa: [pagina „Corian” de pe site-ul oficial](https://www.inventoartdesign.ro/game/1/Corian/detalii/). Limitele de rezistență sunt la [Specificații tehnice](/materiale/specificatii-tehnice).
- `content/pages/materiale--culori.json`
  - 48 de culori Corian, în 8 serii, așa cum apar pe site-ul firmei.
  - Lista este cea publicată de firmă și nu are dată. Producătorul poate schimba gama, iar pe ecran nuanțele diferă: confirmați culoarea la telefon și cereți să vedeți o mostră. [Paletarul pe site-ul oficial](https://www.inventoartdesign.ro/game/1/Corian/culori/)
- `content/pages/materiale.json`
  - Sursa: [pagina „Mobilier pentru bucătărie” de pe site-ul oficial](https://www.inventoartdesign.ro/utile/1/Mobilier-pentru-bucatarie/)
- `content/pages/produse--cluburi-si-restaurante.json`
  - Firma arată că materialele folosite au trecut testele de rezistență la compuși chimici.
  - Sursa: [pagina „Cluburi și restaurante” de pe site-ul oficial](https://www.inventoartdesign.ro/utile/5/Cluburi-si-restaurante/)
- `content/pages/produse.json`
  - prețuri orientative, termen de execuție, transport și montaj. Site-ul firmei nu le publică.
- `content/pages/proiecte.json`
  - 23 de lucrări, cu materialele folosite. Cele cu dată pe site-ul firmei sunt din 2011⁠–⁠2013; pentru lucrări mai noi, întrebați firma.
- `content/projects/receptie-clinica-medicala.json`
  - Recepție din Corian pentru o clinică medicală. Firma arată că materialul nu are pori și se folosește în domeniul medical la recepții, laboratoare și placări verticale.
- `content/projects/restaurant-teppanyaki.json`
  - Amenajare de restaurant în Băneasa Shopping Mall. Site-ul firmei arată fotografii, fără descriere.
  - nespecificate pe site-ul firmei
- `content/projects/scara-corian.json`
  - Fotografiile sunt din timpul lucrărilor: pe site-ul firmei, proiectul apare ca fiind în derulare.
