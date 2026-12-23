# opristrans

Prototype for Opris Trans S.R.L., road haulier in Satu Mare. Source: https://www.opristrans.ro/ (four pages, Romanian), read on 23 December 2026. `robots.txt` allows everything; no terms page or copyright notice.

## Original menu

Flat, no groups, one language.

| Original item | Here |
| --- | --- |
| Despre noi (front page) | `/` |
| Servicii | `/servicii` |
| Cerere oferta | `/cerere-oferta`, with a link to the company's own form |
| Contact | `/contact`, with a link to the company's own form |

## Facts and choices

- The fleet, the client list and "all employees have a professional certificate" are undated in the source. One line on the home page asks visitors to confirm the vehicle by phone.
- "Over 9 years of experience" is left out; the page says "founded in 2001".
- Founded in Medieșu Aurit; head office now at Str. Paris nr. 16, Satu Mare. Two different facts.
- The name appears as "Opris Trans S.R.L." and "OPRISTRANS". The first is used. "Opriș" appears nowhere.
- ADR, groupage and storage are named on the original front page only.
- The one-line explanations of groupage, full load, ADR and oversize are general definitions, not the company's text.
- The map link is an address search; the point on the company's own map was not checked.
- The official form asks for: from, destination, e-mail, description. The e-mail button opens a message with these headings (the sender's address is already in it).

## Pictures

- `kamion.jpg` (346 x 629) is linked, without a caption: the source does not say that it is a company vehicle. The other two photos of the front page are not used.
- The logo was redrawn from the 5x enlarged header picture; an overlay on the original matches. The line that breaks into road dashes is the site's one motif.
- The vehicle drawings are our own (`src/components/Vehicles.tsx`), at one scale, and marked as indicative.

## Open placeholders

- Photos of the company's vehicles and team.
- Accepted ADR classes, oversize limits, address and size of the storage space.
- Opening hours, tax code (CUI) and trade register number.

## For the next site

- A haulier without usable photos: draw the published fleet as the first screen. In a grid whose columns are as wide in `fr` as the drawings' viewBox, all vehicles keep one scale.
- A grid with full-width `::before` and `::after` needs `grid-column` set on every item, or the items flow into other columns.
- Tracing a 300 px logo gave wavy edges; drawing it by hand from measured points on the enlarged copy took less time.
