# romservice

Redesign prototype for Romservice (SC ROMSERVICE SRL), supplier of paint shop materials and equipment, Brașov.
Source: https://www.romservice.ro/ (Romanian, read on 23 December 2026).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Prima pagina | `/` |
| Despre noi | `/despre-noi` |
| Știri: Broșura Romservice, Cataloage, Târguri și expoziții | `/stiri`, `/stiri/brosura-romservice`, `/stiri/cataloage`, `/stiri/targuri-si-expozitii` |
| Știri: Abonare, Dezabonare newsletter | External links in the menu, on `/stiri` and in the footer |
| Magazin, six groups with their brands and categories | `/magazin`, `/magazin/<group>/<brand>/<category>`, same order |
| Oferte speciale | `/magazin/oferte-speciale` |
| Suport: colour tools | `/suport`, sections with the instructions and the external links |
| Suport: Cursuri, Service, Comenzi | `/suport/cursuri-de-instruire`, `/suport/service-unelte-si-echipamente`, `/suport/comenzi-produse` |
| Contact, county map | `/contact`, choice of county |
| Contact: Filiale, Formular contact | `/contact/filiale`; the form is an external link |
| Top strip: Departamentul industrial | `/contact/departamentul-industrial` |
| Top strip: Termeni și condiții | Left out until the company supplies the text |
| Acces membri | External link in the Magazin menu, on the home page and on every catalogue page |
| Search | `/magazin/cautare`, over all products, by name, code and brand |

## Open placeholders and questions for the company

- Opening hours of the head office and the branches?
- Current addresses of the branches, above all Sibiu and Arad?
- Which offers are valid now?
- Text of the terms and conditions?
- Is the course fee (1900 lei with accommodation, 1600 lei without) still current?
- Models and photos for IRT, Drester and Herkules?
- Should Iwata, Mirka, Starcke and Prima System, present among the catalogues, be brands in the shop?
- Which phone number takes orders from Ialomița county? The page shows the head office.

## Sources and choices

- The catalogue is `content/globals/catalog.json`: 1501 products in the order of the shop, with name and code. Packaging, availability and data sheets stay on the official product page, which every name links to.
- Paints and consumables are rows with codes, because their pictures only repeat the label. Equipment is shown as cards with the linked 300 px photos.
- Representatives are shown with name and counties. Their mobile numbers and e-mail addresses are on the linked official page.
- The years on `/despre-noi` come from the company's own magazine of January 2018, linked there.
- The industrial offer comes from the company's Metal Show 2023 brochure, linked there.
- Sizes of the PDF files come from the server's answer.

## Notes for the next site

- The logo was a 401 px JPG. Its letters are close to Libre Franklin Black Italic, so each letter was fitted from the font to the traced outline and the arc redrawn as curves: sharper than a trace.
- The first screen is a drawing (`public/pistol.svg`): a spray gun whose paint is the arc of the logo. It stands on the lower edge, cropped from the left on phones.
- `src/data/catalog.ts` and `src/components/CatalogPage.tsx` build all catalogue pages from one JSON file. `src/app/cautare.json/route.ts` exports the search list as a static file, loaded only on the search page.
- `SiteMenu.tsx` got an optional `href` for a heading inside a panel, for groups with a page of their own.
- `colorexplorer.rmpaint.com` and `color-explorer.rmpaint.com` ask robots not to read them, so those links are unchecked.
- `crawl.mjs` asks for about 430 linked photos, one every two seconds: about 15 minutes.
