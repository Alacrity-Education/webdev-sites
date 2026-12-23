# ambientintermed (Ambient Intermed SRL, Constanța)

Built on 23 December 2026 for https://www.ambient-intermed.ro/ (Romanian only). Twelve pages.

## Original menu and where each item went

| Original group | Items | Here |
| --- | --- | --- |
| Top strip | Apartamente, Case / Vile, Terenuri, Spații birouri | sections of `/vanzari` and `/inchirieri`, and the drawing on the home page |
| Header | Despre noi, Contact | `/despre-noi`, `/contact` (the highlighted button) |
| Header | Programul Prima Casă, Simulare credite, Info imobiliare | links on `/info-utile` |
| Button bar | Constructii, Portofoliu lucrări | `/constructii`, `/portofoliu` |
| Button bar | Adaugă cerere/ofertă, Exclusivități, Anunțuri negociate | links on `/vanzari`; the first also on `/` and `/inchirieri` |
| Footer: Vânzări | eight kinds of property | "Vânzări" dropdown: sections of `/vanzari`, each with the link to the full list |
| Footer: Închirieri | five kinds of property | "Închirieri" dropdown: sections of `/inchirieri` |
| Footer: Info utile | Info vânzători, Info cumpărători | pages with the same names |
| Footer: Info utile | Ghid imobiliar, Taxe notariale, Cariere, Știri | links on `/info-utile` |
| Side icons | Servicii, Ocazii, BNR rate | `/servicii`; links on `/vanzari` and `/info-utile` |
| Home page | Ansambluri, Tranzacționate, Proiect Kamsas | links on `/vanzari`; `/proiect-kamsas` |
| Blog, Presa, search box | | left out |

## Open placeholders

- Working days and hours.
- Tax ID and trade register number, photos of the team and the office.
- Photos of finished works, with the year of each.

## Questions for the company

- Which properties are for sale or to let today, and at what price?
- Which flats in the Kamsas building are still available, at what price, and at what stage is the building?
- Which instalment and discount terms apply now?
- Which flats are on the third floor?
- Which fees and commissions apply now?
- Which phone number should visitors use for adverts?
- How many buildings has the company completed so far?
- Do you still buy flats, studios and farm land directly?

## Choices

- Listings show 41 adverts, all from 2017, each with its date, code, price and "negociabil" where the advert has it, under a heading with the year and a request to phone.
- The number of rooms of the Kamsas flats comes from the floor plans. Prices per square metre stand under "Prețuri de la începutul construcției", with a request to phone.
- "Peste 20 de imobile construite" carries the year of its page, 2016.
- The four construction photos have no caption with a place: the company names none.
- "Transport" means moving furniture, as in the company's list of services.
- `public/logo.svg` is redrawn from the company's logo. The drawing on the home page is our own: one folded line and red slanted marks, both taken from the logo. No photo is copied; all are linked.
- Code base: `site/wolkerinvest`, with new blocks, colours and first screen.

## For the next site

- `src/components/Skyline.tsx`: a street in one line, cut in square pieces that join at the ground. Six in a row on wide screens, three on phones; each is a link, and inner pages reuse their own piece.
- `src/components/Units.tsx`: flats of a building level by level, with the level's plan marking the flat under the pointer or focus, and a viewer for the plans.
- The `offers` block lists adverts as rows (title, facts, code, date, price) and needs no photos.
