# multiactive

Source: https://www.multiactive.ro/. Romanian only.
Private ambulance service in Giurgiu, with a construction division.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Prima pagina | `/` |
| Despre noi | `/despre-noi`, with the construction division (`#constructii`) and the three diplomas of 2013 (`#diplome`) |
| Tarife investigatii imagistica clinica Sanamed | `/tarife-investigatii-imagistica-clinica-sanamed`, with a search; label in the bar shortened to "Tarife imagistică Sanamed", full in the footer |
| Transport sanitar neasistat | `/transport-sanitar-neasistat`, with dialysis (`#dializa`) and transport by water (`#naval`) |
| Contact | `/contact`; the message form is linked, not copied |
| Vehicle photo gallery (not in the menu) | six photos on `/transport-sanitar-neasistat` |

The original menu has no groups, so this one is flat too, in the same order.

## Questions for the firm

- Are the kilometre rates added to the "with transport" price at Sanamed?
- Which prices and rates apply now, in which currency, with or without VAT?
- Price with transport for "RMN cerebral cu angiografie RM pentru flux venos"?
- Address of the Sanamed clinic, and how are appointments made?
- Area, hours and price of home consultations?
- Hours of the dispatch centre?
- Counties, conditions and settlement of dialysis transport?
- Boat, routes and price of transport by water?
- Permits and certificates of the ambulance service, with their dates?
- Company registration data?

## Choices

- The kilometre rates stand above the price table and in the "with transport" column.
- Prices, rates and phone hours carry the year 2022 and a request to phone.
- 0246 950 is the leading number; 0371 198 549 is on the contact page.
- 112 is given for public emergency assistance, as on the firm's ambulance.
- The construction division is on `/despre-noi`; the diplomas carry the year 2013.
- Facebook is linked but was not opened by our tools.

## For the next site

- `src/components/Call.tsx`: a band with one very large number, and on phones a call bar fixed at the bottom of the screen (`position: sticky; bottom: 0` as the last child of `body`, plus `scroll-padding-bottom`).
- `src/components/PriceTable.tsx`: a price list with search without diacritics, filter by kind, and stacked rows on phones.
- A local number of seven digits (0246 950) is dialled without +40; `tel()` keeps it as `tel:0246950`.
- The markdown link pattern did not accept spaces in an address, so `tel:0246 950` was left as plain text. `Md.tsx` here accepts them after `tel:`.
- WordPress: `/wp-json/wp/v2/pages` gives the date of the last change of each page when the page itself shows none.
- `serve.mjs` on a port in use: the test ran on someone else's site. Ask the system for a free port.
