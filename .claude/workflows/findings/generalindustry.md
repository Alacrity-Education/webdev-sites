# generalindustry

Source: https://www.general-industry.ro/ (Romanian, with an English version of some pages; read on 23 December 2026).
`robots.txt` allows everything; no terms page and no copyright notice were found.

## Menu

The original menu has nine items and no groups. Labels and order are kept; two groups bring it to six items and a button.

| Original | Here |
| --- | --- |
| Despre noi (`index.php`) | `/` and `/despre-noi` |
| Distribuție (`distributie.php`) | group Distribuție: `/distributie` (search, nine brands) and one page for each brand with a published range: Schneider Electric, Himel, Phoenix Contact, Osram, Courbi. Hensel, 3M, Siemens and Haupa are sections of `/distributie` |
| Servicii (`servicii.php`) | group Servicii: `/servicii` |
| Portofoliu (`portofoliu.php`) | `/portofoliu`: the seven works described on the services page |
| Info Stoc (`infostoc.php`) | `/info-stoc`, with a link to the firm's own form |
| Aplicații (`aplicatii.php`) | `/servicii#aplicatii` |
| Cerere de ofertă (`cerere_de_oferta.php`) | the highlighted button, `/cerere-de-oferta`, with a link to the firm's own list and form |
| Cariere (`cariere.php`) | `/cariere` |
| Contact (`contact.php`) | `/contact` |
| Hartă site (footer) | the search covers the same product list |
| Noutăți (`noutati.php`) | linked from `/distributie#noutati`, with its years in the heading |

English: Services is `/en#services`; Portfolio and Careers are linked from there and open the Romanian pages.
Pages: `/en`, `/en/distribution`, `/en/stock-info`, `/en/offer-request`, `/en/contact`. The language link leads to the same page, or to the home page when there is none.

## Open placeholders

- Opening hours of the office and the warehouse (`/contact`, `/en/contact`).
- Certificates in force: number, edition, validity (`/despre-noi`).

## Questions for the firm

- What are the opening hours?
- Which quality certificate is in force?
- Are the Schneider Electric competence centre and approved panel builder statuses current? Is General Industry Prod Construct the same company?
- Which brands are distributed today, and for which is the firm an official distributor? Is Rehau still among them?
- Which product groups should stay in the online list?
- Is the sales position open?
- Which colleagues should appear on the contact page?
- Which other works should be shown, with their years?

## Choices

- Red is the logo's, blue is the firm's website colour. Motif: the two steps under the letters of the logo carry the titles.
- The logo is redrawn with straight lines in `public/favicon.svg`; the header and footer use the same file.
- Brand names are set in type, without the manufacturers' logos.
- `public/catalog.json` holds the product list (name, code, group). A result opens the group's page in the firm's catalogue, because the quantity field is there. Group names are written with diacritics.
- A group without products in the list has no link on the brand page.
- On the home page the three photos stand in the order of the three works below them, each from its own work.
- Photos are linked and cropped by the browser (`ratio` in `content/media/`). `public/og.jpg` is the only made picture.
- The quality certificate is told in the past tense, "din prezentarea firmei", with a request to ask for the one in force.

## For the next site

- `object-fit: cover` with an `aspect-ratio` crops a linked photo without a copy in git.
- `PhotoRow` (`src/components/Picture.tsx`) puts photos of different shapes side by side at one height: `flex-grow` equals width / height.
- `CatalogSearch` loads its list only when the field is used; 1,505 products are 17 KB compressed.
- When the language is kept in the session, links need `lang=`.
