# sistemgas

Prototype for SC SISTEMGAS SRL, Timișoara. Source: http://sistemgas.ro/ (read 22 December 2026).

## Original menu and where it went

Flat, five items, kept in the same order with the same labels.

| Original | Here |
| --- | --- |
| Home | `/` |
| Despre Noi | `/despre-noi` |
| Servicii | `/servicii` |
| Noutăți | `/noutati`: the public notice of March 2026 and the earlier documents |
| Contact | `/contact` |

Pages outside the original menu:

| Original | Here |
| --- | --- |
| Autorizații | `/despre-noi#autorizatii` |
| Clienții noștri | `/despre-noi#clienti` |
| Articles: installation types | `/servicii#tipuri` |
| Articles: car installation, Autogas | `/autogas`, linked from `/servicii#autogas` |
| Articles: effects of pollution | link to the official page, from `/autogas` |
| Politica (2008), Comunicate (2009), Informatii (2026) | links to the official documents, from `/noutati` |

## Which source was used

- Address, telephone and activities of the depot: the public notice of 20 March 2026, which agrees with the contact page.
- The notice says "24 ore/zi si 5 zile/saptamana" about the technological activity. It is not shown, because it is not an opening time.
- Tank sizes come from the offer (1.000–50.000 l) and the general article (100.000 l).
- Clients are headed "de-a lungul timpului".
- Only company contacts are shown.

## Questions for the firm

- Which authorisations and certificates are in force, with number and date?
- Which clients may be named today?
- What are the opening hours of the office, of deliveries and of the Autogas pump?
- What are the delivery area, minimum quantity, delivery time and price of LPG?
- What are the tax number and trade register number?
- Which news should be shown?
- Up to which size are tanks offered?

## Notes for the next site

- The logo and favicon are traced from the company's own picture with `potrace`.
- The two photographs are cropped copies in `public/images/`.
- The map point comes from the Stereo 70 coordinates in the public notice, converted to WGS 84. Notices under Law 59/2016 can give coordinates: a good source for a confirmed point.
- `/autogas` has no menu entry. `also` in `header.json` marks "Servicii" while it is open.
- The home page drawing is CSS and real text: the telephone number on the tank is a link.

## Share picture

`public/og.jpg` (1200 x 630) is a capture of the first screen, named in `src/utilities/siteMetadata.ts` for every page.
