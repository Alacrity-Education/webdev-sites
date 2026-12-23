# italmarco

Foreign VAT refund, temporary employment agency and investment consulting in Oradea. Official site: https://italmarco.ro/, read on 23 December 2026.
Six pages in four languages (Romanian, Italian, French, English), plain CSS and typed JSON. The JSON reader and `tel()` come from `main` and `site/elitcontab`.

## Original menu and where each item went

The original menu is flat, so this one is flat too.

| Original | Here |
| --- | --- |
| Despre noi (also the home page) | `/despre-noi`, short version on `/` |
| Contact (second) | `/contact`, the one highlighted button at the end of the bar |
| rambursare tva | `/rambursare-tva` |
| agent de munca | `/agent-de-munca` |
| consultanta financiara | `/consultanta-financiara` |
| Three service banners | "Serviciile noastre" on the home page |
| Authorisation badge | Scan with number and date, on `/` and `/agent-de-munca` |
| ANOFM, ANAF logos | Plain links in the footer |
| FSE logo | Not carried over |
| Language flags | RO IT FR EN above the menu, in the original order; each leads to the same page |

In Italian, French and English the original menu lists About and Contact and reaches the services through banners. Here every language has the same menu.

## Choices

- The map in the first screen shows the four states the firm names for the fuel excise duty (Belgium, France, Italy, Slovenia) and Oradea. The legend says so. Borders: Natural Earth, public domain.
- The logo is redrawn as SVG from the published JPG: every dot of the lettering was located in the picture.
- "36 countries", the excise states, "5 years" and "over 25 years" come from undated text. The VAT page and the map legend ask visitors to phone for the current list; the number of countries is not on the home page.
- The authorisation is dated 12 October 2015 on the scan. The page gives the date and asks visitors to phone for its current status. The ministry's name follows the scan.
- The scan adds "Ap. 2" to the address; the contact page does not, and is followed.
- Who hires and pays the temporary staff: the Romanian, English and French pages say the agency, the Italian page says the client may. All four languages here follow the Romanian page.
- English, French and Italian texts are the firm's own, with the grammar tidied.
- The stock photographs are small or carry Romanian lettering, so none is used.

## Open placeholders

- Opening hours
- VAT refund: documents needed, time limits, cost
- Jobs available, countries of work, rates for companies
- List of consulting services and fees
- Current status of the authorisation
- Photographs of the office or team

## For the next site

- Four languages with one root layout: `src/app/[[...path]]/layout.tsx` gets `params.path`, takes the language from its first part and sets `<html lang>`. The 404 page is `src/app/global-not-found.tsx` with `experimental.globalNotFound`.
- A page's `key` is the same in every language, and the language switch finds the other address by it.
- A map as first screen: give the section the colour of the sea and let the text stand on the ocean. Place the picture from the middle of the page, keep place names in HTML so they stay readable on phones, and fade the top edge with `mask-image` where the map sits below the text.
- Put a figure under the heading it belongs to: "36 countries" is about VAT and first stood under the fuel excise heading.
- `crawl.mjs` knows the unofficial-site notice only in Romanian, Hungarian and English, so French and Italian pages are reported without cause.
- `contrast.mjs` does not see a picture under a text and reports light place names on a dark country.
- U+00A0 and U+2060 can land in a source file as invisible characters. Write them as escapes and search with `grep -P`.
