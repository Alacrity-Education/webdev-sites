# texsistem

Source: https://texsistem.ro/ (Romanian only), read on 23 December 2026.

## Original menu and where each item went

The original has a top bar and two side lists, "Produse" and "Servicii". The side lists became the two dropdowns, in the original order.

| Original | Here |
| --- | --- |
| Prima pagina | `/` |
| Cum cumpar? | `/cum-cumpar` |
| Cos cumparaturi | the shop itself: every product row links to its page in the shop |
| Contact, Detalii de contact | `/contact`, with a link to the original contact form |
| Produse | dropdown, first link "Toate produsele" (`/produse`) |
| Antiefractie | `/produse/antiefractie` |
| CCTV | `/produse/cctv` |
| Interfonie | `/produse/interfonie` |
| Control acces | `/produse#control-acces` |
| Auto | `/produse/auto` |
| Taximetrie | `/produse/taximetrie` |
| Monitorizare GPS | `/produse#monitorizare-gps` |
| Statii radio | `/produse#statii-radio` |
| Automatizari | `/produse#automatizari` |
| Telefonie | `/produse#telefonie` |
| Servicii (nine entries) | dropdown and `/servicii`, one row each |
| Optiuni panoul de control | link "Ce găsiți în cont" on `/cum-cumpar` |
| Harta magazin | the footer |
| ANPC | footer |

Subcategories are sections of the category pages. A category with at most one product is a section of `/produse`. Account pages, visitor opinions and the exchange rate are not brought over.

## Open placeholders

- `/servicii`: tariffs for fitting and repairs, area served, authorisations.
- `/cum-cumpar`: delivery cost and area, payment methods, returns, warranty.
- `/contact`: opening hours.

## Questions for the company

- Which prices apply now, and do all of them include VAT?
- Which price applies now for the Elka taxi lamp, with and without magnets, and is a lamp part of the Elitax package?
- Which taximeters are sold now, and which fiscal rules do they meet?
- Which products are still sold, and which models of radios, telephone exchanges, time clocks, DVRs and NVRs are available?
- Which brand should the four cameras carry?
- What does the lifetime warranty of the Viper CAN alarm cover?
- What are the opening hours, the area served and the valid authorisations?
- Is there a photo of the workshop, the team or finished work that may be used?

## Choices

- Prices are shown as published, under "Prețuri orientative", with the phone number above them. Products without a published price say "Preț la cerere".
- The word mark is redrawn from its typeface (DejaVu Sans Bold, a free font) in flat blue.
- The first screen is a drawing, `public/strada.svg`: a house, a block of flats, a car and a taxi. Yellow marks what the company fits. The product links stand under each drawing.
- Product pictures are linked from the company's site and never shown wider than their own size.
- The map link searches for the street and says so.

## For the next site

- When a word mark uses a common font, find the font and export its outlines: cleaner than tracing a small picture.
- When only small product pictures exist, one picture per group beside a list of products looks better than one picture per product.
- `<symbol>` drawings in one file under `public/` serve the page, the share picture and the phone version.
