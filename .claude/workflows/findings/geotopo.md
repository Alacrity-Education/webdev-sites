# geotopo (Geo Topo S.R.L., cadastre, topography and geodesy, Tulcea and Bucharest)

Official site: https://geotopo.ro/, read on 23 December 2026. Romanian, no second language. Green and
blue from the logo, Sofia Sans. First screen: a street plan of Tulcea with the head office marked.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home, Companie, Clienti, Cariere, Parteneri, Contact | same names and order: `/`, `/compania`, `/clienti`, `/cariere`, `/parteneri`, `/contact` |
| Servicii | "Servicii" dropdown, first link `/servicii` |
| Side list: Cadastru general + 3 | first column of the dropdown, `/cadastru-general` and pages under it |
| Side list: Cadastru de specialitate + 7 | second column; roads, railways, forests and waters have pages, the other three are sections of `/cadastru-de-specialitate` |
| Side list: Topografie, Geodezie, Intabulare, Certificat energetic, Evaluari, Baze de date GIS, Consultanta | third column, "Măsurători, acte, evaluări", one page each |
| Politica de confidentialitate, cookies | footer, external links to the official pages |

Addresses are the original ones. The always-open side list is kept beside every service page on wide screens.

## Placeholders

- Opening hours of both offices; number and date of the authorisation; dates and validity of the ISO certificates.
- Year of each work; current vacancies.
- Current staff and equipment; whether the class I authorisation is still held.

## Choices

- Staff, equipment and works figures: published by the firm by January 2016, the last change of its Companie page (`modified` of the front page is only a later save). The pages say "până în 2016".
- ISO certificates: editions of the 2000s, since replaced, so the page gives one past-tense sentence without editions.
- Lists of documents (2013 and 2014) carry a request to phone first. Fees and terms of the cadastre office are left out for the same reason.
- Indicative prices of the energy certificate are shown with their year.
- Client names as published; Therme Nord București stands only on the Companie page.
- Turnover is left out: it has no date.
- Photos are linked and shown at their own size, up to 755 px.
- Office positions on the plans are the GPS coordinates on the Contact page; OpenStreetMap has block A10 at the Tulcea one.
- One partner is named without a link.

## For the next site

- Street plans: `public/images/harta-*.svg`, drawn from OpenStreetMap (one Overpass query with a generic
  client name) in the Stereo 70 projection, with grid crosses at 200 m. 20 to 55 KB each. Keep the credit.
- `Documents` in `src/blocks/Simple.tsx`: a list of papers with the form each needs (original, certified copy).
- `src/Header/ServiceTree.tsx`: side list built from the same `header.json` as the menu.
- Three columns in the dropdown: see `.sm-panel[data-long]` in `globals.css`.

## Final check

- Source lines, reading dates and remarks about what is or is not published were taken off the pages. Where a detail is old or missing, the page only asks visitors to phone. The sources and open questions are in this file.
