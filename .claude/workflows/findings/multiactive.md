# multiactive

Official website: https://www.multiactive.ro/ (read 23 December 2026, Romanian only, a plain copyright line in the footer, no terms page, robots.txt open).
A private ambulance service with its headquarters in Giurgiu, which also has a construction division. The site has five pages, last updated in August 2022.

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
Not carried over: the empty pages "Noutati" and "Harta Giurgiu", the Twitter icon (no account behind it) and the RSS feed.

## Open placeholders

- Home consultations: area, hours, price.
- Hours of the dispatch number outside Monday to Friday, 08:00-16:00.
- Transport: what the price per kilometre covers, VAT, minimum charge; dialysis: counties, conditions, who pays.
- Transport by water: details of the boat, routes, price, a larger photo. The banner of 2022 shows a boat with its crew, too small to use.
- Sanamed clinic: address, appointments, current prices, currency.
- Construction: finished work, photos, contact person.
- Authorisations and certificates of the ambulance service, with dates; company identifiers.

## Choices to check

- The page texts still put construction first; the banner of 2022 and the sign on the building present an ambulance service with home consultations. The site follows the newer identity.
- "Home consultations" and transport "by water" come from the banner of 2022, the sign and the "Despre noi" page. The e-mail addresses are only in the banner.
- 0371 198 549 is on the sign and on vehicles in the photos of 2022, not on the contact page. It is shown on `/contact` as another number, with that explanation.
- `officetulcea@` and `officealexandria@` are in the banner. No postal address is published for those towns today, so no branches are shown.
- The price list has 71 rows. "RMN cerebral cu angiografie RM pentru flux venos" has 50 in the column with transport, while similar rows have 950. The published figure is kept and marked "de confirmat".
- The price with transport is lower than the one without, and the column heading also gives the prices per kilometre. The official page does not explain this, so the site says so.
- "gat" in the price list is written "gât"; the figures of all 71 rows were compared with the official table by script.
- The diplomas concern construction (domain 41, balance sheet of 2012), so they stand beside that division.
- The line about 112 is written on one of the company's own ambulances.
- Dates of the vehicle photos come from the photo data or the file names.
- The Facebook page is linked from the official site; it was not opened.

## For the next site

- `src/components/Call.tsx`: a band with one very large number, and on phones a call bar fixed at the bottom of the screen (`position: sticky; bottom: 0` as the last child of `body`, plus `scroll-padding-bottom`).
- `src/components/PriceTable.tsx`: a price list with search without diacritics, filter by kind, and stacked rows on phones.
- A local number of seven digits (0246 950) is dialled without +40; `tel()` keeps it as `tel:0246950`.
- The markdown link pattern did not accept spaces in an address, so `tel:0246 950` was left as plain text. `Md.tsx` here accepts them after `tel:`.
- WordPress: `/wp-json/wp/v2/pages` gives the date of the last change of each page when the page itself shows none.
- `serve.mjs` on a port in use: the test ran on someone else's site. Ask the system for a free port.
