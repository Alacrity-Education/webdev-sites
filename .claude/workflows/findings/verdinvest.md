# verdinvest

Redesign proposal for VERDINVEST S.R.L., Târgu Mureș: equipment hire, construction works, tools for sale.
Source: https://verdinvest.ro/, read on 22 December 2026. Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| home | `/` |
| Închirieri, with a side list of 55 items | `/inchirieri`: the same 55 items in eight groups, with a filter. The menu opens the groups |
| Lucrări, with a side list of ten pages | `/lucrari` and five pages under it; the menu keeps the original labels |
| - Aducțiune apă, canalizare | `/lucrari/aductiune-apa-canalizare` |
| - Lucrări de subtraversare, Drumuri naționale, Căi ferate | `/lucrari/subtraversare` and two sections |
| - Carotare în beton | `/lucrari/carotare-beton` |
| - Spargeri și demolări, De spargere, Transport moloz | `/lucrari/demolari`, section `#transport-moloz` |
| - Tăiere în beton, Tăiere beton cu fir diamantat | `/lucrari/taiere-beton`, section `#fir-diamantat` |
| - tiles without a page: terasament, transport utilaje, bobinaj electric | terasament with the haulage section; the other two named with "call" |
| Vânzări, with four products | `/vanzari`, one section each |
| Older sale pages (2012–2019) outside that list: pumps, generators, core bits, trailer, tipper | named on `/vanzari` with their date and a link to the official page; no prices copied |
| contact | `/contact`; the form is linked, not copied |
| Portofoliu (home page) | photos on the demolition page, two YouTube films linked from the works pages |
| Footer: Catalog | left out: the official page holds only a Flash viewer that no browser opens |
| Footer: Cookies, Politica de confidențialitate, Lucrări construcții Mureș | footer links to the official pages; the last one describes another firm, Verdi Industrial Construct, and says so |

## To be supplied by the firm

- opening hours, company number (CUI, trade register)
- hire prices and terms: deposit, transport, with or without operator
- current sale prices (published ones are from February 2013 and December 2020) and whether they include VAT
- validity of the ISO/OHSAS certificates and of the railway supplier authorisation
- the 5-year guarantee for water and sewer works: conditions valid today
- whether 0365 809 809 and the second e-mail address are still used
- reference works with place and year

## Choices

- Contact data: those of the contact page and footer. Every dated claim carries its date on the page.
- Hire photos come from the item pages and may show a similar model, so the page asks visitors to check the model.
- Formwork width is left out until the firm confirms it; "abrasive segments" have a page but are not in the hire list.
- One photo is a resized copy (the two JCB machines, 1632 and 800 px webp). All others are linked.
- The drilling diagram of the firm (`subtrav.jpg`) carries another company's © mark. `public/images/subtraversare.svg` is our own drawing in its place.
- The logo was traced from the 384 px version on the published colour sheet.

## For the next site

- WordPress `-1024x768` copies can be heavier than the 1400 px original. Compare the sizes before using them in `srcset`.
- Small originals (under 480 px) look bad enlarged. `Picture` with `whole` shows them at their own size.
- A long equipment list works as one page: groups with anchors, a filter without diacritics, and the phone number in the "no result" text.
- A colour sheet of the logo is often larger than the logo file. Trace each colour by its channel (`r` for orange, `g - r` for green).
