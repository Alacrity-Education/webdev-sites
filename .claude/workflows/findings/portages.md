# portages

Redesign proposal for Porta Ges, Oradea: garage doors, gate automation, railings and PVC joinery.
Source: https://portages.ro/, read on 23 December 2026. Romanian only.

## Original menu and where each item went

Same order. The product groups inside the "Produse" pages are the columns of the dropdown here.

| Original | Here |
| --- | --- |
| Home | `/` |
| Produse | `/produse`, dropdown with three groups |
| Usi de garaj | `/usi-de-garaj` (both kinds compared), `/usi-de-garaj-industriale`, `/usi-de-garaj-rezidentiale` |
| Sisteme de automatizari | `/automatizari`, then `-porti-batante`, `-porti-culisante`, `-usi-sectionale`, `-accesorii` |
| Constructii Ges Residence | `/constructii-ges-residence`, with `#podgoria` and `#fagetului` |
| Servicii | `/servicii` |
| Mentenanta si Service | `/mentenanta-si-service` |
| Parteneri | `/parteneri` |
| Contact | `/contact`; the form is a link to the official page |
| Facebook, catalogue, ANPC, EN / IT / DE | footer links to those pages |

## To be supplied by the firm

- models, materials, sizes and photos of railings and PVC joinery
- full company name, tax and trade register numbers

## Choices

- One landline, one mobile and one set of hours, from the contact page, with a request to confirm by phone.
- Ges Residence is a separate company and has its own page; its pictures are marked as project images.
- The front page and the galleries use the photos of the two door pages; pictures with readable number plates are left out.
- All photos are linked, except the Hoppkit picture, which is a cropped copy (`public/images/nice-hoppkit.webp`). The logo is redrawn: letters traced, teal mark drawn by hand (`public/portages.svg`).
- The bar is dark because the logo is made of white letters.

## For the next site

- Product pages can end with a photo gallery: look at the whole page before choosing pictures.
- `Drawings.tsx` has simple line drawings of a swing gate, a sliding gate, a sectional door and a garage section that shows the lintel.
- `Compare.tsx` is a table that stacks on phones; a value that is the same for all is repeated in the table and written once on phones.
- A product dropdown with three groups: three grid columns, with the group's own page across the top.

## Questions for the firm

- Which mobile number and which closing time apply now?
- What warranty applies to industrial doors and to automation?
- Does free transport cover every order and area?
- What is the smallest lintel for residential doors?
- Are the limits of the sectional door motors in metres or square metres?
- Which automation models are sold today?
- At what stage are the Podgoria houses and the duplex on strada Făgetului?
