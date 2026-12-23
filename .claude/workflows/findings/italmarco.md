# italmarco

Foreign VAT refund, temporary employment agency and investment consulting in Oradea. Source: https://italmarco.ro/.
Four languages (Romanian, Italian, French, English), plain CSS and typed JSON. The JSON reader and `tel()` come from `main` and `site/elitcontab`.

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

Every language has the same menu here.

## Questions for the firm

- Opening hours?
- VAT refund: how is the claim filed today, which documents are needed, how long does it take and what does it cost?
- Which countries and which excise states does the service cover now?
- Which contract does a temporary worker sign, and with whom?
- Which permit is in force?
- Jobs available, countries of work, rates for companies?
- List of consulting services and fees?
- Can you send photographs of the office or team?

## Choices

- The map in the first screen shows the four states named for the fuel excise duty and Oradea. The legend says so. Borders: Natural Earth, public domain.
- The logo is redrawn as SVG.
- The VAT page and the map legend ask visitors to phone for the current list.
- The permit is shown with its year, 2015, and a request for the one in force. The ministry's name follows the scan.
- Legal and procedural sentences are left out until the firm confirms them.
- All four languages say the same and follow the Romanian page.
- The address follows the contact page.
- No stock photographs are used.

## For the next site

- Four languages with one root layout: `src/app/[[...path]]/layout.tsx` gets `params.path`, takes the language from its first part and sets `<html lang>`. The 404 page is `src/app/global-not-found.tsx` with `experimental.globalNotFound`.
- A page's `key` is the same in every language, and the language switch finds the other address by it.
- A map as first screen: give the section the colour of the sea and let the text stand on the ocean. Place the picture from the middle of the page, keep place names in HTML so they stay readable on phones, and fade the top edge with `mask-image` where the map sits below the text.
- Put a figure under the heading it belongs to: "36 countries" is about VAT and first stood under the fuel excise heading.
- `crawl.mjs` knows the unofficial-site notice only in Romanian, Hungarian and English, so French and Italian pages are reported without cause.
- `contrast.mjs` does not see a picture under a text and reports light place names on a dark country.
- U+00A0 and U+2060 can land in a source file as invisible characters. Write them as escapes and search with `grep -P`.
