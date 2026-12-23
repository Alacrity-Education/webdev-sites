# arix

Redesign prototype for ARIX IMPEX SRL, Sfântu Gheorghe (Sepsiszentgyörgy), Covasna: plumbing, heating, building materials and steel.
Source: https://www.arix.ro/, read on 23 December 2026. Romanian at `/`, Hungarian at `/hu`, one English page at `/en`.

## Original menu and where each item went

The original opens with a language choice, then has a flat menu of three items. It stays flat, in the same order and with the same labels.

| Original (RO / HU / EN) | Here |
| --- | --- |
| Language choice | RO / HU / EN in the header, on every page |
| Despre noi / Rólunk / About us | `/despre-noi`, `/hu/rolunk`, `/en#about` |
| Produse / Termékek / Products | `/produse`, `/hu/termekek`, `/en#products` (links to the Romanian list) |
| Contact / Kapcsolat / Contact | `/contact`, `/hu/kapcsolat`, `/en#contact` |
| Certificates (pictures on "Despre noi") | one dated sentence in the "Despre noi" text, in all three languages |
| Street sketch and map of Romania (on "Contact") | our own street map and directions |

## Open placeholders (box on the contact page)

- street number, opening hours, delivery terms
- stock, sizes and prices today
- tax and trade register numbers

## To ask the firm

- The product list and the 3000 square metres have no date; the "about" text dates from about ten years after 1994. Pages ask visitors to phone first.
- The brands DUNAFERR, HAKA, GEBERIT, ONDULINE and CAVATORTA: are all still sold?
- The certificate (SRAC no. 1335, ISO 9001:2000) was valid until 20 June 2006. Is there a current one?

## Sources that differ

- GEBERIT tanks, HAKA, CAVATORTA, PPRC pipes and heating accessories stand only in the Romanian list, polystyrene sheets only in the Hungarian one. Both languages here show the union.
- What the firm sold at first: "especially water and gas pipes" in Romanian, "only steel pipes" in Hungarian. Each language keeps its own.
- Retail and wholesale, and clients from several counties, stand in the English text (and the first also in the certificate). Used in all languages.
- Own vehicles: Romanian and English text only. Used in all languages.
- The name is "ARIX IMPEX" in the texts and "ARIX IMP-EX" on the certificates. The texts are followed.

## Choices

- The shelf on the home page (`src/components/Drawing.tsx`) is drawn in the manner of the firm's logo: black shapes, white outline, white reflection. The groups are ours; the original has one list.
- `OrderList.tsx`: visitors tick products, add size and quantity, and get a ready e-mail in their own mail program, or copy the list. Nothing is sent or stored by the site.
- The logo is redrawn as SVG from the largest published copy, without the ® sign.
- All photos are linked and never drawn larger than the file (400 px, 200 px and 150 px wide). They have no captions on the original; one general view of a stand is left out because of another company's brand in the foreground.
- `public/harta.svg` is drawn from OpenStreetMap, which has a building named "ARIX Impex" (way 436992518). Its place agrees with the firm's own sketch. Keep the credit line.

## For the next site

- Where all photos are tiny, take the drawing style from the logo and draw the goods: it fills the first screen and stays sharp.
- `api.openstreetmap.org/api/0.6/map.json?bbox=` answers curl's default name; two requests covered 2 × 3 km. Search its answer for the firm's name before calling the location unknown.
- `SiteMenu` marks every item that points at a section of the page being read. If a language has one page only, switch the mark off in CSS.
- With `overflow-x: clip` on the body a too long word is cut off without a scrollbar. Compare `document.documentElement.scrollWidth` with `clientWidth` at 320 px in every language: "Sepsiszentgyörgyön" in the main title needed a smaller size there.
