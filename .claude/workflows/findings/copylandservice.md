# copylandservice

Read on 23 December 2026. Romanian only.
Prices and hours are shown as "din 2010", with a request to phone first.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| acasă | `/` |
| servicii și prețuri (group) | "Servicii și prețuri" (group) |
| – print, with its own list of ten sections | `/print`, with the same ten sections in the same order |
| – refill | `/refill` |
| – reparații și întreținere | `/reparatii` |
| – distribuție papetărie și birotică | `/produse#papetarie`, with what the front page says |
| produse de vânzare | `/produse`, with what the front page says |
| contact | `/contact` |
| footer: copiatoare, imprimante, scannere, multifuncționale, consumabile | `/produse#echipamente`, `/produse#consumabile` |

## Questions for the company

- Calea București 53: opening at 08:30 on working days (used), or at 8:00?
- Service contacts: the numbers under "Service și închiriere copiatoare" are used. Are they the current ones?
- Is the name "Copyland Service" (used, as in the logo) or "Copy Land Service"? Is the company hiring?

## Questions on the pages still to be filled

- Current prices and opening hours, holiday hours; are both shops and all numbers in use?
- How are files sent for printing? Prices for laser cartridges?
- Terms of the maintenance contract and of copier rental?
- Product list, stock, delivery?
- Full company name, tax code, trade register number?

## Choices

- Prices are only on the inner pages. They are written with "lei" everywhere.
- Left out from the refill questions: savings in percent, prices of new cartridges and printers, opinions on printer warranties.
- The four photos with text banners are cropped copies in `public/images/`; two photos are linked. No caption names the premises.
- Contacts shown: the general company contacts and the two service phones.
- Logo: letters traced, swirl enlarged five times, both in one SVG. The turquoise is the start key in the first photo and a colour of the logo.

## For the next site

- `GET /api/0.6/map?bbox=…` of OpenStreetMap gives enough for a street map drawn as SVG (30 to 40 KB each). House number 49 on Strada Republicii is not in it, so that place is between numbers 47 and 53 and the page says it is approximate.
- A photo beside text of unknown height: `height: 0; min-height: 100%` on the image makes it follow the text.
