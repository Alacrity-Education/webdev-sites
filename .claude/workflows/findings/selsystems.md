# selsystems

Source: https://selsystems.ro/ (Romanian only), read on 23 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| home | the logo, and "Acasă" in the footer |
| despre noi | `/despre-noi` |
| servicii, 12 services | dropdown "Servicii": `/servicii`, one section for each, in the same order |
| distributie produse, 11 categories | dropdown "Distribuție produse": `/produse`, one section for each, in the same order, 30 products |
| suport clienti | `/suport-clienti`: service after installation, by phone and e-mail |
| referinte | `/referinte`, all 31 names, sorted into four groups |
| cariere, with the list of jobs | `/cariere` |
| contact | `/contact` |
| Prelucrarea datelor cu caracter personal | linked from the footer |

The contact and job forms are replaced by phone and e-mail. The newsletter is not rebuilt.

## Questions for the company

- Which authorisations and certificates apply now, with number and validity (`/despre-noi`)?
- What does each service include, and which area is served (`/servicii`)?
- Which products and prices apply now (`/produse`)?
- What are the service conditions, response time and guarantee (`/suport-clienti`)?
- What are the year and the installed system for each reference, and may all be named (`/referinte`)?
- Which jobs are open now (`/cariere`)?
- What are the opening hours (`/contact`)?
- How many years of experience should be shown?

## Choices to confirm with the company

- No prices: visitors are asked to phone for model, price and availability.
- "Din 2002" is used instead of a number of years of experience.
- Technical data are copied as published, with diacritics added.
- Two systems that are named only under "despre noi" (articles in shops, outdoor lighting) are at `/servicii#alte-sisteme`.

## Pictures

- First screen and category pictures are our own drawings (`src/components/Gate.tsx`, `Art.tsx`). They show kinds of equipment, not the models in the catalogue.
- One photo from the company's slide show, a smoke detector, as a converted copy at its own width of 443 px.
- The mark is redrawn as shapes and simplified: no shadow or outline.

## For the next site

- When a site has no large photo, one drawing of the company's equipment in the logo colours, plus small drawings in the same shapes for the catalogue, gives pictures to the whole site.
- `site-menu.css` fills two columns by rows. To read them downwards, set `grid-auto-flow: column` and a number of rows for each panel (`globals.css`, `.sm-panel[data-long]`).
- The gate slides open once in 3.4 s; screenshots taken earlier show it half closed. It stands open with reduced motion.
- `content/globals/catalog.json` feeds both the front page and `/produse`.
- The code comes from `scorpionsecurity`; hero, blocks, colours, font and order are new.
