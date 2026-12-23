# copylandservice

Read on 23 December 2026. No `robots.txt` (404), no terms page; the footer has only "copyright Copyland Service Brasov". Romanian only.
The pages carry the server date 8 November 2010 and the pictures 10 June 2010, so prices and hours are shown as "din 2010", with a request to phone first.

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

## Open placeholders

- Current prices and opening hours, holiday hours; whether both shops and all numbers are still in use.
- How files are sent for printing. Prices for laser cartridges.
- Terms of the maintenance contract and of copier rental.
- Product list, stock, delivery.
- Full company name, tax code, trade register number.

## Choices

- Prices are only on the inner pages. They are written with "lei" everywhere; the original mixes "LEI" and "RON".
- Left out from the refill questions: savings in percent, prices of new cartridges and printers, opinions on printer warranties.
- The four photos with text banners are cropped copies in `public/images/`; two photos are linked. None is identified as the company's premises, so no caption says so.
- The contact page also names the service director with a personal e-mail address. Left out: general company contacts are enough; the two service phones are shown.
- Logo: letters traced, swirl enlarged five times, both in one SVG. The turquoise is the start key in the first photo and a colour of the logo.

## For the next site

- `GET /api/0.6/map?bbox=…` of OpenStreetMap gives enough for a street map drawn as SVG (30 to 40 KB each). House number 49 on Strada Republicii is not in it, so that place is between numbers 47 and 53 and the page says it is approximate.
- A photo beside text of unknown height: `height: 0; min-height: 100%` on the image makes it follow the text.
