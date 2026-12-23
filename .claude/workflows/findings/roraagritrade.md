# roraagritrade

Redesign prototype for RORA AGRI TRADE S.R.L., pallet repair and wood recycling, Dumbrava, Prahova county. Source: http://www.roraagritrade.ro/ (one page, Romanian, read on 23 December 2026).

## Original content and where each part went

The original is one page without a menu. The menu here is flat and follows the order of that page.

| Original section | Here |
| --- | --- |
| Ofertă generală, recondiționare | `/` (first screen), `/paleti` |
| Asigurăm trasabilitatea deșeurilor de lemn | `/deseuri-de-lemn`, short version on `/` |
| Posibilități de colaborare: service total, service parțial, întreținere | `/paleti#service` |
| Înlocuire, furnizare, închiriere | `/paleti#stoc` |
| Recuperare, depozitare și livrare | `/paleti#recuperare` |
| Company data, phones, e-mail | `/contact` and the footer of every page |

## Placeholders on the pages, questions for the company

- Which pallet types and sizes are repaired, supplied and rented?
- Minimum quantity, prices and delivery times?
- Photos of the pallets, the workshop and the yard? Original logo file?
- Authorisation for wood waste: number, issuer, validity?
- Which kinds of wood waste are accepted, from what quantity, and which documents does the customer receive?
- Opening hours? Village and street for number 456A, and where are pallets handed over?
- Who answers each of the two phone numbers?
- Do the free replacement of badly damaged pallets and the nationwide collection of waste still apply? The pages ask visitors to confirm conditions by phone.

## Notes

- Texts are the firm's own, with diacritics, shortened. The three groups on the home page are ours; every entry in them is the firm's.
- `public/sigla.svg`, `sigla-alb.svg` and `favicon.svg` are traced from the published logo: each pixel assigned to one of its five colours, enlarged ten times, one `potrace` run per colour.
- `public/desene/` holds our drawings: boxes in an isometric projection, written by a small script, painted from the lowest layer up. Brown is old wood, green the new parts, the two colours of the logo's ring. They show no pallet standard, because the firm names none.
- On wide screens the drawing on the home page has a negative top margin in percent, so the stack rises beside the title at every width without overlapping it.
- The request button is a `mailto:` with a subject and empty lines to fill in; there is no form.
- Code started from the `corpsolclean` branch. New blocks: `Needs`, `Compare`, `Waste`.
- Four short menu items and the phone button fit from 1024 px.
