# arix

Redesign prototype for ARIX IMPEX SRL, Sfântu Gheorghe (Sepsiszentgyörgy), Covasna: plumbing, heating, building materials and steel.
Source: https://www.arix.ro/. Romanian at `/`, Hungarian at `/hu`, one English page at `/en`.

## Original menu and where each item went

A language choice and a flat menu of three items, kept in the same order and with the same labels.

| Original (RO / HU / EN) | Here |
| --- | --- |
| Language choice | RO / HU / EN in the header, on every page |
| Despre noi / Rólunk / About us | `/despre-noi`, `/hu/rolunk`, `/en#about` |
| Produse / Termékek / Products | `/produse`, `/hu/termekek`, `/en#products` (links to the Romanian list) |
| Contact / Kapcsolat / Contact | `/contact`, `/hu/kapcsolat`, `/en#contact` |
| Certificates (pictures on "Despre noi") | one dated sentence in the "Despre noi" text, in all three languages |
| Street sketch and map of Romania (on "Contact") | our own street map and directions |

## Questions for the firm

- Street number, opening hours, delivery terms?
- Stock, sizes and prices today?
- Tax and trade register numbers?
- Which of the brands DUNAFERR, HAKA, GEBERIT, ONDULINE and CAVATORTA are sold now?
- Is there a current certificate, after SRAC no. 1335 (ISO 9001:2000, valid until 20 June 2006)?

## Choices

- Both languages show the full list of products, services and vehicles. The mobile number stands on the contact page of all three.
- The texts carry no "now" or "today"; the certificate is dated. Visitors are asked to phone for the current range.
- The name is written "ARIX IMPEX".
- The shelf on the home page (`src/components/Drawing.tsx`) is drawn in the manner of the firm's logo: black shapes, white outline, white reflection. The groups are ours.
- `OrderList.tsx`: visitors tick products, add size and quantity, and get a ready e-mail in their own mail program, or copy the list. Nothing is sent or stored by the site.
- The logo is redrawn as SVG as in the original, without the ® sign.
- All photos are linked and never drawn larger than the file (400 px, 200 px and 150 px wide). One general view of a stand is not used, because of another company's brand in the foreground.
- `public/harta.svg` is drawn from OpenStreetMap, which has a building named "ARIX Impex" (way 436992518). Its place agrees with the firm's own sketch. Keep the credit line.

## For the next site

- To fill a first screen without a large photo, take the drawing style from the logo and draw the goods: it stays sharp.
- `api.openstreetmap.org/api/0.6/map.json?bbox=` answers curl's default name; two requests covered 2 × 3 km. Search its answer for the firm's name before calling the location unknown.
- `SiteMenu` marks every item that points at a section of the page being read. If a language has one page only, switch the mark off in CSS.
- With `overflow-x: clip` on the body a too long word is cut off without a scrollbar. Compare `document.documentElement.scrollWidth` with `clientWidth` at 320 px in every language: "Sepsiszentgyörgyön" in the main title needed a smaller size there.
