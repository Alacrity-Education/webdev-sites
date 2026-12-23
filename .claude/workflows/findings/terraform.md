# terraform

Source: https://terraform.ro/ (Romanian and English), read on 23 December 2026. No robots.txt, no terms page; the footer says
"Copyright © 2010 Terraform" on inner pages and "© 2025 Terraform" on the home and contact pages. The texts are undated.

## Original menu and where each item went

Same groups, order and labels in both languages. Differences: "Anunțuri publice" is new in the Companie group (the original
lists the notices on its home page), and Servicii starts with an overview page.

| Original | Here (Romanian; English in `/en/...`) |
| --- | --- |
| Home | `/` |
| Companie: Despre noi, Certificari, Referinte, Parteneri | `/companie/despre-noi`, `/companie/certificari`, `/companie/referinte`, `/companie/parteneri` |
| Servicii: Montaj ceramica in pat vibrat | `/servicii/montaj-in-pat-vibrat` |
| Servicii: Furnizare si montaj bariere antipraf EMCO | `/servicii/bariere-antipraf-emco` |
| Servicii: Turnari sape si beton elicopterizat | `/servicii/sape-si-beton-elicopterizat` |
| Servicii: Furnizare si montaj profile structurale MIGUA | `/servicii/profile-structurale-migua` |
| Servicii: Montaj ceramica prin lipire | `/servicii#prin-lipire` (placeholder, no text published) |
| Portofoliu: Industriale, Comerciale, Rezidentiale | `/portofoliu/industriale`, `/portofoliu/comerciale`, `/portofoliu/rezidentiale` |
| Contact | `/contact` |
| Five notices on the home page | `/companie/anunturi`, linked from the menu and the end of the home page |
| Catalogues (EMCO, MIGUA 1 and 2) | Linked from their service pages |

## Open placeholders

- Description of tiling with adhesive; types and thicknesses of epoxy floors (`/servicii`).
- Thicknesses, strength classes and finishes for screeds and power-floated concrete.
- Certificates in force: the published ones were valid until 21 May 2012, and the page says so.
- Tax code, trade register number, founding year, office hours.
- Work done and area for Metropolis Center and Soravia; photos of the residential projects.
- Larger photos: the published ones are 500 × 300 px.

## Choices to confirm with the company

- "Lider pe piața..." and "nu facem greșeli niciodată" from the company text are left out.
- Polus Center, Cluj: the portfolio gives about 14 000 m² of tiles, the letter of 10 December 2008 gives 13 242 m² for tiles, screed and
  joints together. The commercial page shows both; the home page uses the portfolio.
- Letter from Pazo Vest: its contract value is not repeated in the text.
- Carrefour: 5 projects in București and 12 in the rest of the country, of which the site names eight towns, so "printre care" stays.
- "Bariere antipraf EMCO": the catalogue is about entrance mats, so the page describes those.
- The future Tiago Mall projects announced in the old text are left out.
- Address: the contact page and the notices (2017–2022) give Str. Ion Brezoianu 18; the 2009 certificates give another one. The first is used.
- Fax: only in the notice of 17 February 2022.
- Notices: two dates come from the file names, one from the document, two are undated. The files give 30 October 2017 as the last day for comments on one.
- Interior photos of Carrefour and Carrefour Colentina and the photos of Maritimo are not used; ask the company for its originals.
- The English text about screeds is our translation of the Romanian page. The other English texts are rewritten in plain English.

## For the next site

- The white floor with the red inlay is computed: a plane in one-point perspective, the inlay a polyline offset in the plane and then projected. Two
  crops, wide and phone, 14 KB and 4 KB of SVG. The inlay ends in the contact strip because both use the same red.
- The logo was redrawn as shapes and strokes over an enlarged copy, which gives cleaner letters than tracing 20 px high text. A banner image held a larger copy than `logo.png`.
- `Tiles.tsx`: areas as tiles with `100cqw / 25` and two gradients, no element per tile.
- Alt texts in two languages: `alt` and `altEn` on the photo, swapped in `src/data/site.ts`.
- `joined()` in `Md.tsx` also keeps ranges ("250–400") and units ("m²") on one line.
- One share image per language (`terraform-og.png`, `terraform-og-en.png`).
- The EMCO catalogue gives one traffic rating for CONSUL, MARSCHALL, RADIAL and PLAZA together; do not split it.
- Skeleton for two languages taken from axaintlconstruct.

## Source notes taken off the pages

The pages now speak only to visitors. The earlier wording, with the source and date of each fact:

- Aproximativ 200.000 m² de placări ceramice. Firma se prezintă drept principalul furnizor de servicii de finisaje pentru Carrefour.
- As the company publishes them. The text is undated.
- Autoitalia și Citroën. Despre Citroën, firma scrie: showroom de 900 m² și service de 2.500 m².
- Așa cum le publică firma. Textul nu are dată.
- Cifrele și lucrările sunt cele publicate pe [site-ul firmei](https://terraform.ro/), citit la 23 decembrie 2026. Textele de acolo nu au dată; recomandările sunt din 2008–2011.
- De completat: tipuri și grosimi. Firma le numește printre specializările ei; întrebați la [021 326 11 06](tel:+40213261106).
- Figures and projects are those published on [the company’s site](https://terraform.ro/en/en.html), read on 23 December 2026. The texts there are undated; the reference letters are from 2008–2011.
- Hypermarkets, supermarkets, showrooms and halls. The company’s list gives no years; the reference letters are from 2008–2011.
- Hypermarketuri, supermarketuri, showroomuri și hale. Lista firmei nu are ani; recomandările scrise sunt din 2008–2011.
- Mall-uri și galerii comerciale. Lista firmei nu are ani; recomandările scrise sunt din 2008–2011.
- Malls and shopping galleries. The company’s list gives no years; the reference letters are from 2008–2011.
- PDF, 0,3 MB. Fără dată; observațiile s-au primit până la 30 octombrie 2017.
- PDF, 0.3 MB. Undated; comments were accepted until 30 October 2017.
- Producătorii de materiale pe care firma îi prezintă ca parteneri.
- Source: [About us](https://terraform.ro/en/desprenoi.html), read on 23 December 2026.
- Source: [Ceramic assembly vibrating bed](https://terraform.ro/en/montaj-in-pat-vibrat.html), read on 23 December 2026. The page is undated; confirm the standards in force when you ask for an offer.
- Source: [Certifications](https://terraform.ro/en/certificari.html), read on 23 December 2026.
- Source: [Contact](https://terraform.ro/en/contact.html), read on 23 December 2026.
- Source: [Emco dust barrier assembly](https://terraform.ro/en/montaj-bariere-antipraf-emco.html), read on 23 December 2026. The technical data come from the maker’s catalogue.
- Source: [Installation of MIGUA structural profiles](https://terraform.ro/en/montaj-profile-structurale.html), read on 23 December 2026. The technical data come from the maker’s catalogues.
- Source: [Partners](https://terraform.ro/en/parteneri.html), read on 23 December 2026.
- Source: [Portfolio, commercial projects](https://terraform.ro/en/portofoliu.html), read on 23 December 2026.
- Source: [Portfolio, industrial projects](https://terraform.ro/en/industriale.html), read on 23 December 2026.
- Source: [Portfolio, residential projects](https://terraform.ro/en/rezidentiale.html), read on 23 December 2026. The list is undated.
- Source: [References](https://terraform.ro/en/referinte.html), read on 23 December 2026.
- Source: [the company’s site](https://terraform.ro/en/en.html), read on 23 December 2026.
- Source: the Romanian page [Turnări șape și beton elicopterizat](https://terraform.ro/ro/turnari-sape-si-beton-elicopterizat.html), translated here, read on 23 December 2026. The areas come from the company’s portfolio and are undated.
- Sursa: [Bariere antipraf EMCO](https://terraform.ro/ro/montaj-bariere-antipraf-emco.html), citit la 23 decembrie 2026. Datele tehnice sunt din catalogul producătorului.
- Sursa: [Certificări](https://terraform.ro/ro/certificari.html), citit la 23 decembrie 2026.
- Sursa: [Contact](https://terraform.ro/ro/contact.html), citit la 23 decembrie 2026.
- Sursa: [Despre noi](https://terraform.ro/ro/desprenoi.html), citit la 23 decembrie 2026.
- Sursa: [Montaj ceramică în pat vibrat](https://terraform.ro/ro/montaj-in-pat-vibrat.html), citit la 23 decembrie 2026. Pagina nu are dată; confirmați standardele în vigoare la cererea ofertei.
- Sursa: [Parteneri](https://terraform.ro/ro/parteneri.html), citit la 23 decembrie 2026.
- Sursa: [Portofoliu, proiecte comerciale](https://terraform.ro/ro/portofoliu.html), citit la 23 decembrie 2026.
- Sursa: [Portofoliu, proiecte industriale](https://terraform.ro/ro/industriale.html), citit la 23 decembrie 2026.
- Sursa: [Portofoliu, proiecte rezidențiale](https://terraform.ro/ro/rezidentiale.html), citit la 23 decembrie 2026. Lista nu are dată.
- Sursa: [Profile structurale MIGUA](https://terraform.ro/ro/montaj-profile-structurale.html), citit la 23 decembrie 2026. Datele tehnice sunt din cataloagele producătorului.
- Sursa: [Referințe](https://terraform.ro/ro/referinte.html), citit la 23 decembrie 2026.
- Sursa: [Turnări șape și beton elicopterizat](https://terraform.ro/ro/turnari-sape-si-beton-elicopterizat.html), citit la 23 decembrie 2026. Suprafețele sunt din portofoliul firmei și nu au dată.
- Sursa: [site-ul firmei](https://terraform.ro/), citit la 23 decembrie 2026.
- Termenele din anunțuri au trecut. Sursa: [pagina de început a site-ului firmei](https://terraform.ro/), citit la 23 decembrie 2026.
- The deadlines in these notices have passed. Source: [front page of the company’s site](https://terraform.ro/), read on 23 December 2026.
- În total, firma scrie că a contractat peste 100 de proiecte, cu aproximativ 500.000 m² de gresie și 700.000 m² de șapă.
