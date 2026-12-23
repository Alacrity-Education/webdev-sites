# terraform

Source: https://terraform.ro/ (Romanian and English), read on 23 December 2026. No robots.txt.

## Original menu and where each item went

Same groups, order and labels in both languages. "Anunțuri publice" is new in the Companie group, and Servicii starts with an overview page.

| Original | Here (Romanian; English in `/en/...`) |
| --- | --- |
| Home | `/` |
| Companie: Despre noi, Certificari, Referinte, Parteneri | `/companie/despre-noi`, `/companie/certificari`, `/companie/referinte`, `/companie/parteneri` |
| Servicii: Montaj ceramica in pat vibrat | `/servicii/montaj-in-pat-vibrat` |
| Servicii: Furnizare si montaj bariere antipraf EMCO | `/servicii/bariere-antipraf-emco` |
| Servicii: Turnari sape si beton elicopterizat | `/servicii/sape-si-beton-elicopterizat` |
| Servicii: Furnizare si montaj profile structurale MIGUA | `/servicii/profile-structurale-migua` |
| Servicii: Montaj ceramica prin lipire | `/servicii#prin-lipire` (placeholder) |
| Portofoliu: Industriale, Comerciale, Rezidentiale | `/portofoliu/industriale`, `/portofoliu/comerciale`, `/portofoliu/rezidentiale` |
| Contact | `/contact` |
| Five notices on the home page | `/companie/anunturi`, linked from the menu and the end of the home page |
| Catalogues (EMCO, MIGUA 1 and 2) | Linked from their service pages |

## Open placeholders

- Description of tiling with adhesive; types and thicknesses of epoxy floors (`/servicii`).
- Thicknesses, strength classes and finishes for screeds and power-floated concrete.
- Certificates in force today.
- Tax code, trade register number, founding year, office hours.
- Work done and area for Metropolis Center and Soravia; photos of the residential projects.
- Larger photos.

## Choices

- Polus Center, Cluj: the area is the one from the portfolio.
- Carrefour is shown as a collaboration between 2006 and 2009.
- "Bariere antipraf EMCO": the page describes the entrance mats of the catalogue.
- Address: Str. Ion Brezoianu 18, from the contact page.
- The English text about screeds is our translation of the Romanian page; the other English texts are rewritten in plain English.

## For the next site

- The white floor with the red inlay is computed: a plane in one-point perspective, the inlay a polyline offset in the plane and then projected. Two
  crops, wide and phone, 14 KB and 4 KB of SVG. The inlay ends in the contact strip because both use the same red.
- The logo was redrawn as shapes and strokes over an enlarged copy, which gives cleaner letters than tracing 20 px high text.
- `Tiles.tsx`: areas as tiles with `100cqw / 25` and two gradients, no element per tile.
- Alt texts in two languages: `alt` and `altEn` on the photo, swapped in `src/data/site.ts`.
- `joined()` in `Md.tsx` also keeps ranges ("250–400") and units ("m²") on one line.
- One share image per language (`terraform-og.png`, `terraform-og-en.png`).
- The EMCO catalogue gives one traffic rating for CONSUL, MARSCHALL, RADIAL and PLAZA together; do not split it.
- Skeleton for two languages taken from axaintlconstruct.

## Questions for the company

- Which certificates are in force today?
- Is 021 326 11 07 the fax number to show?
- Which dates should the public notices carry?
- Can the company send original photos of its works?
