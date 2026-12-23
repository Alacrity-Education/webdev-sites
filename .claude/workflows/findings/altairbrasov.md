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
| Ambalaje din lemn (title only) | Cherestea și produse: `/produse-din-lemn#ambalaje`, with the photos from the portfolio |
| Pompa Putzmeister 715 | Servicii: `/servicii#pompare-beton` |
| Ignifugarea lemnului (title only) | Servicii: `/servicii#ignifugare` |
| Contact | `/contact`; the contact form is linked, not copied |

"Tencuieli mecanizate" stands only in the original home page list; here it is `/servicii#tencuieli-mecanizate`.
The seven services beside the first photo repeat the list at the top of the original home page.

## Facts to know

- Address: Contact, the home page and the footer give Calea Feldioarei 80. "Cine suntem" and the 2018 data notice give Str. Cărămidăriei 6 (in the notice, as registered office). The pages here use Calea Feldioarei 80.
- Phone: 0730 005 966 everywhere. The 2018 notice also has a landline, not used here; the trade register number on the contact page comes from it.
- "Peste 20 de ani de experiență" is undated on the source; the furniture factory dates from 1998.
- Left out: the ISO 9001:2001 certificate (old edition, no date), the home page video (it is on a private person's channel).
- The pump: 100 m horizontal, 80 m vertical, 18 m³/h, grain up to 16 mm, 68 bar, from its own page.
- Room areas of the Finnish model are read from the two plan PDFs. No total area is published, so none is given.
- Years beside some works come from the date printed in the photos.

## Open placeholders

- Opening hours, tax code, bank account.
- Price list with its date, sizes in stock.
- House price per square metre, duration, payment stages, warranty; price and validity of the promotion.
- Place, year and area of each work.
- Plastering and fire-retardant treatment: description, prices, approval documents.

## Notes

- 361 photos are linked, at most 700 px wide, so the first photo takes two thirds of the page.
- Left out of the portfolio: duplicates, photos of children, close views of people, and photos where another company's name is readable. All photos were looked at on 23 December 2026. Two photos stood in the wrong set and were moved or dropped by their file names.
- The logo is redrawn as SVG from the published 200 px picture, with a darker wordmark for white ground.
- New blocks: `Structure` (drawing of a timber frame with four numbered parts), `Steps`, `Stock`, `Figures`, `Rooms`, `Ask` (three e-mails with the points to fill in). `Works` and `Lightbox` come from `rolandconst`, the base from `buildeco`.
- The content files of the portfolio were generated: one media file per photo, alt text by hand for products and covers, numbered for the rest.

## Questions for the company

- Is there a current offer for the Finnish model house, with a price and a period?
- Which address is right for the timber yard: Calea Feldioarei 80 (used here) or Str. Cărămidăriei 6?
