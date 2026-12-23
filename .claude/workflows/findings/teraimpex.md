# teraimpex

Source: https://www.teraimpex.ro/, its pages and about 50 PDF catalogues. Romanian only.
A supplier of school laboratories and workshops: the offer is in the PDFs, one or more per laboratory.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` |
| Istoricul Proiectelor POSDRU 2010-2013 | Despre noi, `/proiecte-posdru` |
| Despre noi, Echipa, Parteneri | Despre noi: `/despre-noi`, `/echipa`, `/parteneri` |
| Contact | `/contact` |
| Politica Cookies, Politica de Confidențialitate | footer, links to the official pages |
| Proiecte pentru lucrari practice | Despre noi, `/lucrari-practice` |
| Materiale didactice (left column) | dropdown and `/materiale-didactice`, one page per laboratory |
| TERMENI SI CONDITII | `/comanda#conditii` |
| Biologie, Chimie, Fizica, Stiintele Naturii | group "Laboratoare de științe" |
| the workshops and laboratories under INVATAMANT LICEAL | groups "Ateliere" and "Laboratoare tehnice", in the original order |
| INVATARE PRIN EXECUTIA UNOR PROIECTE | `/lucrari-practice` |
| Mecanica, Mecatronica, Automatizare and the other maker's categories, INVATAMANT UNIVERSITAR, Academie, DESCRIERE PRODUSE Engleza | `/christiani`, links to the maker's site |
| MINT-STEM-IT-Robotica-AI, Table interactive, Truse K&H, AutoEDU, Opel Rocks-e and other tiles of the home page | on the page of the matching laboratory |
| Mobilier | `/materiale-didactice`, "Altele", on request |
| Proiecte, Finantare pentru educatie 2014-2020 | `/proiecte`, `/proiecte/finantare-2014-2020` |
| Proiecte ROSE with its three pages | `/proiecte/rose` |
| Cursuri | `/cursuri` |
| Platforma E-Learning | `/e-learning`, with the C-LEARNING licences of the catalogues |
| Noutati si Evenimente, Galerie foto | Despre noi: `/noutati`, `/galerie` |
| ANPC, Comisia Europeană | footer |

"Consortiu regional de invatamant dual" (first item of the home page) is `/invatamant-dual`, under Proiecte.

## Content choices

- Ten price lists are data (`content/labs/*.json`): name, code, price without VAT. Prices on the pages come from the 2026 documents; the others are linked with their month.
- Where two catalogues list one article, the price stands with the name, month and link of its catalogue (`source` on the product; the conveyor 050464 has it).
- The date and size of each document come from the server's headers (`Last-Modified`, `Content-Length`).
- An offer list with quantities stays in the visitor's browser and opens as an e-mail. The total is the sum of the list prices, marked as indicative.
- Only the general phone numbers and e-mail address are shown.
- The figure of 1000 equipped laboratories is dated 2014 on the page.
- Logo redrawn as vector from the company's colour logo. The crescent is used once more, on the first screen.
- Photos are linked. The 3D rooms are the ones the company shows for each laboratory.

## Open placeholders and questions for the company

- What are the opening hours?
- Which courses should be listed, with which dates and fees?
- How many laboratories have been equipped to date?
- What is the relation between SC TERA IMPEX SRL and SC TRD SRL, and which address should visitors use?
- Which ordering terms (delivery times, free transport, returns) should the site give?
- Should the fax number be shown?
- Until when do the prices of the 2026 catalogues apply?
- Which price applies to the conveyor 050464?
- Which photos of the workshop and the courses may be used?
- Which photos may be used for biology, chemistry, natural sciences and CAD-CAM?

## For the next site

- PDFs with two columns: `pdftotext -layout` puts two products on one line. Check code and price against the `-raw` order too.
- A catalogue page built from the PDF text can be verified by script: every code and price must be in the source file.
- Such a script does not catch a price left out as "on request". For each of those, look at the rendered PDF page: a price in its own text box lands elsewhere in the extracted text.
- Copy the conditions of a licence (schools only, signed agreement, upgrade of an earlier package) beside its price.
- Lists with `partial: true` hold a selection of the PDF; the page says so.
- A long dropdown reads better with the longest group last, across the whole panel, in three columns.
