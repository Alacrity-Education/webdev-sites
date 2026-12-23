# altairbrasov

Redesign prototype for SC ALTAIR SRL, Brașov: timber houses, timber yard, wood products, concrete pumping.
Source: https://www.altair-brasov.ro/ (Romanian only, read on 23 December 2026).

## Original menu and where each item went

| Original (vertical list, 11 items) | Here |
| --- | --- |
| Acasa | `/` |
| Despre noi: Cine suntem? | Despre noi: `/despre-noi` |
| Despre noi: Prelucrarea datelor, Cookie-uri | same group, external links to the official pages |
| Portofoliu (filters: Case de lemn, Mobilier urban, Produse din lemn, Mansarde si acoperisuri) | Portofoliu: `/portofoliu`, with the same four filters as sections |
| Promotii | Case din lemn: `/promotii` |
| Case din lemn | Case din lemn: `/case-din-lemn` |
| Depozit de cherestea | Cherestea și produse: `/depozit-de-cherestea` |
| Produse din lemn | Cherestea și produse: `/produse-din-lemn` |
| Ambalaje din lemn | Cherestea și produse: `/produse-din-lemn#ambalaje`, with the photos from the portfolio |
| Pompa Putzmeister 715 | Servicii: `/servicii#pompare-beton` |
| Ignifugarea lemnului | Servicii: `/servicii#ignifugare` |
| Contact | `/contact`; the contact form is linked, not copied |

"Tencuieli mecanizate", from the original home page list, is `/servicii#tencuieli-mecanizate`.
The seven services beside the first photo repeat the list at the top of the original home page.

## Choices

- Address: Calea Feldioarei 80, from the contact page.
- Phone: 0730 005 966.
- The pump: 100 m horizontal, 80 m vertical, 18 m³/h, grain up to 16 mm, 68 bar, from its own page.
- Room areas of the Finnish model are read from the two plan PDFs.
- Years beside some works come from the date printed in the photos.

## Open placeholders

- Opening hours, tax code, bank account.
- Price list with its date, sizes in stock.
- House price per square metre, duration, payment stages, warranty; price and validity of the promotion.
- Place, year and area of each work.
- Plastering and fire-retardant treatment: description, prices, approval documents.

## Notes

- 361 photos are linked; the first photo takes two thirds of the page.
- The portfolio leaves out duplicates and close views of people. All photos were looked at on 23 December 2026.
- The logo is redrawn as SVG, with a darker wordmark for white ground.
- New blocks: `Structure` (drawing of a timber frame with four numbered parts), `Steps`, `Stock`, `Figures`, `Rooms`, `Ask` (three e-mails with the points to fill in). `Works` and `Lightbox` come from `rolandconst`, the base from `buildeco`.
- The content files of the portfolio were generated: one media file per photo, alt text by hand for products and covers, numbered for the rest.

## Questions for the company

- Is there a current offer for the Finnish model house, with a price and a period?
- Which address should be shown for the timber yard?
- Which certificates are in force?
- How many years of experience should the page give today?
- What is the total area of the Finnish model house?
