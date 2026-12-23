# topgaz

Source: https://topgaz.ro/ (Romanian only, 7 small pages; read in December 2026; the footer is dated 2013, the pages have no date).

## Menu

Original, in order: Prima pagină, Servicii, Instalații, Documente, Proiectare, Contact. The top bar has only Prima pagină, Servicii and Contact; the services page adds buttons to Instalații and Proiectare.

| Original | Here |
| --- | --- |
| Prima pagină | `/` |
| Servicii | group "Servicii", page `/servicii` |
| Instalații | `/servicii#instalatii` (one sentence and the document list on the original) |
| Proiectare | `/servicii#proiectare` (same) |
| Documente | `/documente`. The list stood on three pages; it is here once, with a section for each kind of applicant |
| Contact | `/contact`. Messages go by phone and e-mail; there is no form |
| Photo strip "Proiecte realizate" (on every page, not in the menu) | `/proiecte`, added to the menu |

## Open placeholders

- Authorisations (number, validity), service area, boiler brands serviced (`/servicii`).
- Place, year and client of each photographed project (`/proiecte`).
- Opening hours (`/contact`).
- The document list is headed as the one published in 2013, with one sentence that asks visitors to phone first.

## Questions for the firm

- Which documents are needed today for each kind of applicant?

## Choices

- The company puts gas under "Instalații" and heating under "Proiectare". The labels are kept, with a line under each that says which is which.
- "Focșani" is given as the address only; no service area is stated.
- Logo redrawn from the shop sign in the company's photo; blue, white line and red come from there and are the only motif.
- Left out: product pictures, and three office portraits.
- The area plan is redrawn from the plan on the contact page, without the other organisation shown there. The Google Maps link searches the address.
- Two project photos show the boiler maker's name, so they appear only on `/proiecte`. The text claims no partnership.

## Share picture

`public/og.jpg` (1200 x 630) is a capture of the first screen, named in `src/utilities/siteMetadata.ts` for every page.

## For the next site

- Photos with a white faded border baked in: an `overflow: hidden` frame and `scale: 1.26` on the image show only the middle, so the photo can stay linked (`.frame` in `globals.css`).
- Structure borrowed from `site/instal5f`. Five short menu items and a phone button fit from 1120 px.
- A plan drawn by the company itself places the entrance better than a map search by street number.
