# akocecic

S.C. Ako Cecic S.R.L., international road transport of general goods and ADR goods.
Source: archived copy of the company's one-page site, 4 April 2025
(https://web.archive.org/web/20250404085106/https://akocecic.ro/).

## Original menu and where it went

The original is one page in Romanian, without a menu.

| Original | Here |
| --- | --- |
| Heading: services and four countries | `/` (first screen) and `/transport` |
| E-mail address | `/contact`, `/transport`, the home page and the footer of every page, as plain text marked "de confirmat" |

The flat menu (Acasă, Transport, Contact) is ours.

## Open placeholders

Set `PHONE` and `ADDRESS` in `content/company.ts`; every page then shows them.

- Phone, address, working hours, CUI and registration number
- Vehicle types and capacities
- ADR classes
- Logo and photographs

## Questions for the company

- Which phone number and address should be published?
- Are the services and the four countries still current?
- Which e-mail address should be published?
- Which vehicles and ADR classes does the company offer?
- Is there a logo, and are there photographs of the vehicles?

## Our own choices

- Every page carries the line "Informații din aprilie 2025. Confirmați-le când cereți oferta." under the header and in the footer (`DATED` in `content/company.ts`).
- No e-mail links, e-mail buttons or forms until the company confirms its contact data.
- Colours (dark green, the orange of the ADR plate), the lettering of the name and the drawing are ours.
- The list of what to write in a request for an offer and the one-line meaning of ADR are our text.
- The outlines come from Natural Earth 1:50m (public domain), in an equal-area projection, so sizes and positions are true.

## For the next site

- With no photograph, the shapes of the countries or counties served make a first screen. Leave out the places in between: the title fits in the free corner.
- One SVG file with an `id` per shape serves both the large drawing and the small ones (`<use href="/brand/tari.svg#ro">`).
- White names inside map shapes disappear where they cross the edge. Check them at 320 and 375 px, enlarged; a long name goes beside its shape, in the shape's colour.
