# romconsultltd

Permit and licence consultancy in Mediaș. Official site: https://romconsultltd.ro/, read on 23 December 2026.
Five pages in Romanian, plain CSS and typed JSON. The code base comes from `site/docontab`; the blocks, drawings and style are new.

## Original menu and where each item went

The original menu is flat, so this one is flat too, in the same order.

| Original | Here |
| --- | --- |
| Home | Acasă `/` |
| Despre Noi | section on the home page `/#despre-noi` |
| Servicii | `/servicii`, all seven services in the same order |
| Servicii, Materiale explozive | `/materiale-explozive` |
| Servicii, Materiale nucleare | `/materiale-nucleare` |
| Link-uri (Link-uri Utile, on the home page) | section on the home page `/#link-uri` |
| Contact | `/contact` (header button) |
| RO / EN | Romanian only; the English texts are an open question below |

## Choices

- First screen: seven services in a honeycomb, the hexagon of the logo repeated. Every cell is a link. On phones it is a plain list.
- Colours: the olive of the logo, darkened for text, and near-black.
- The logo is redrawn as shapes, with the name as text.
- The nine explosives items are grouped under short headings, and the first one is split into its eight activities. No item is added or left out.
- "Despre noi" sorts the services under the five words of the firm's own tagline: autorizații, licențe, documentații, proiectare, asistență.
- One photo is linked at its natural size, 255 × 400. It has no caption, because its place is not known. The other pictures are 170 to 180 px wide, so our own icons replace them.
- Texts have diacritics. "Precursor" is written "precursori".
- The authorities keep the abbreviations the firm uses. I.J.P. and I.G.P. lead to the same address, as published.
- The contact form is replaced by a link that opens an e-mail with the same fields: name, phone, message.
- The address opens a map search, not a confirmed point.

## Questions for the firm

- A presentation of the firm, its team and the year it was founded?
- What do the design works ("proiectare") cover?
- A description of drug precursors, diesel, hazardous areas, dual-use licences, courses and legal assistance? Which documents are needed, and how long does it take?
- Opening hours, tax code and trade register number?
- Which address should I.T.M. lead to?
- Own photographs?
- Is an English version wanted, and with which texts?

## For the next site

- A `transition` on colours can be caught half way by a full-page screenshot, which then looks like a contrast fault. Check the computed colour before changing anything.
- `clip-path` also cuts off the focus outline: give a clipped link another focus style.
