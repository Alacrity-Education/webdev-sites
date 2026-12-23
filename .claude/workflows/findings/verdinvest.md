# verdinvest

Prototype for VERDINVEST S.R.L., Târgu Mureș: equipment hire, construction works, tools for sale.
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
| Sale pages (2012–2019) outside that list: pumps, generators, core bits, trailer, tipper | named on `/vanzari` with their date and a link to the official page; no prices copied |
| contact | `/contact`; the form is linked, not copied |
| Portofoliu (home page) | photos on the demolition page, two YouTube films linked from the works pages |
| Footer: Catalog | not carried over |
| Footer: Cookies, Politica de confidențialitate, Lucrări construcții Mureș | footer links to the official pages; the last one is about Verdi Industrial Construct, and the link says so |

## Questions for the firm

- What are the opening hours and company numbers (CUI, trade register)?
- What are the hire prices and terms: deposit, transport, with or without operator?
- What are the sale prices, and do they include VAT?
- Which ISO/OHSAS certificates and railway supplier authorisation are in force?
- Which conditions has the 5-year guarantee for water and sewer works today?
- Should the site show 0365 809 809 and the second e-mail address?
- Which reference works can be listed, with place and year?
- What is the formwork width, and are abrasive segments for hire?

## Choices

- Contact data: those of the contact page and footer. Every dated claim carries its date on the page.
- Hire photos come from the item pages and may show a similar model, so the page asks visitors to check the model.
- Formwork width is not shown.
- One photo is a resized copy (the two JCB machines, 1632 and 800 px webp). All others are linked.
- `subtrav.jpg` is not used (another company's © mark). `public/images/subtraversare.svg` is our own drawing in its place.
- The logo was traced from the 384 px version on the published colour sheet.

## For the next site

- WordPress `-1024x768` copies can be heavier than the 1400 px original. Compare the sizes before using them in `srcset`.
- Show originals under 480 px at their own size: `Picture` with `whole` does that.
- A long equipment list works as one page: groups with anchors, a filter without diacritics, and the phone number in the "no result" text.
- A colour sheet of the logo is often larger than the logo file. Trace each colour by its channel (`r` for orange, `g - r` for green).
