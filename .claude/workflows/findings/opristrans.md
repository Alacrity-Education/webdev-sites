# opristrans

Prototype for Opris Trans S.R.L., road haulier in Satu Mare. Source: https://www.opristrans.ro/ (four pages, Romanian), read on 23 December 2026. `robots.txt` allows everything.

## Original menu

Flat, no groups, one language.

| Original item | Here |
| --- | --- |
| Despre noi (front page) | `/` |
| Servicii | `/servicii` |
| Cerere oferta | `/cerere-oferta`, with a link to the company's own form |
| Contact | `/contact`, with a link to the company's own form |

## Choices

- The home page shows the kinds of vehicles without numbers and asks visitors to phone. The clients stand under "Clienți cu care am lucrat".
- The page says "founded in 2001", in Medieșu Aurit; the head office is at Str. Paris nr. 16, Satu Mare.
- The name is written "Opris Trans S.R.L.".
- The one-line explanations of groupage, full load, ADR and oversize are general definitions, not the company's text.
- The map link is an address search.
- The official form asks for: from, destination, e-mail, description. The e-mail button opens a message with these headings (the sender's address is already in it).

## Pictures

- `kamion.jpg` (346 x 629) is linked, without a caption.
- The logo was redrawn from the 5x enlarged header picture; an overlay on the original matches. The line that breaks into road dashes is the site's one motif.
- The vehicle drawings are our own (`src/components/Vehicles.tsx`), at one scale, and marked as indicative.

## Open placeholders

- Photos of the company's vehicles and team.
- Accepted ADR classes, oversize limits, address and size of the storage space.
- Opening hours, tax code (CUI) and trade register number.

## For the next site

- Drawing the published fleet can be the first screen. In a grid whose columns are as wide in `fr` as the drawings' viewBox, all vehicles keep one scale.
- A grid with full-width `::before` and `::after` needs `grid-column` set on every item, or the items flow into other columns.
- Tracing a 300 px logo gave wavy edges; drawing it by hand from measured points on the enlarged copy took less time.

## Questions for the company

- How many vehicles of each kind does the company have today?
- Which certificates do the drivers hold?
- Which clients may be named?
- Which ADR classes and oversize limits apply?
