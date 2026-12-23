# vttrading: VT Trading SRL (Timișoara), https://vt-trading.ro/

Read on 23 December 2026. `robots.txt` of `vt-trading.ro`, `www.jgheaburidincupru.ro` and `hidroizolatie.vt-trading.ro`
only excludes `/cgi-bin/`. No terms page. Romanian only.

## Original menu and where each item went

Flat bar, seven items. The product pages also carry a second, vertical list of products, which is why "Produse" and
"Jgheaburi" are dropdowns here. Addresses are the original file names without `.html`.

| Original | Here |
| --- | --- |
| Produse | Produse > Toate produsele (`/produse`) |
| Hale industriale | `/hale-industriale` |
| Jgheaburi din cupru | Jgheaburi > `/sisteme-pluviale-din-cupru` |
| Jgheaburi din oțel prevopsit | Jgheaburi > `/sisteme-pluviale-din-otel-prevopsit` |
| Servicii | `/servicii-specializate-pentru-cladiri` |
| Despre noi | `/despre-noi` |
| Contact | `/contact` |
| List: titanzinc, oțel inox | Jgheaburi > `/sisteme-pluviale-din-titanzinc`, `/sisteme-pluviale-din-otel-inox` |
| List: tinichigerie, tablă prevopsită, tablă aluminiu, tablă cupru | Produse > `/tinichigerie-industriala`, `/rulouri-de-tabla-prevopsita` (both sheets), `/tabla-din-cupru` |
| List: tablă titanzinc | a paragraph on `/tabla-din-cupru` |
| List: Enke, Enkolit, scule | Produse > `/solutii-etansare` (with the products of `hidroizolatie.vt-trading.ro`), `/enkolit-adeziv-tabla`, `/scule-unelte-tinichigerie-tabla` |
| PDF files on the three domains | `/cataloage`, and on the page of each product |
| PDF "Dimensiuni jgheaburi" | `/dimensiuni-jgheaburi`, as tables and drawings |

Not brought over: three 3D viewers for an older browser, and a slide show of Enkolit photos.

## Placeholders

Opening hours; delivery (area, cost, terms); the Rheinzink list of parts.

## Facts to confirm with the firm

- Is 31 the street number of the office in Ghiroda?
- Pre-painted steel: is 0.45 to 1.5 mm right for bent parts and 0.45 to 2 mm for coils?
- What are the codes of these gutter parts? They are shown as "cod la telefon": inner corner 90° in RAL 9002, 6005, 8004; end cap 20 cm in testa di moro, RAL 7016, RAL 7037; M10 screws on the zinc-coated list.
- Copper expansion joints for rectangular and flat gutters: codes 275406.. and 275407.. from the copper catalogue of June 2017.
  Are they the current ones?
- What is the full number of the stainless grade written "1.403"?
- Are the welded copper downpipes of 80, 100 and 120 mm and the straight and oblique outlets of the June 2017 catalogue still sold?
  The copper page names them and links the catalogue.
- Prices: only linked, with the date of each list (tools August 2025, Enke April 2023, WUKO February 2021).
- Colours per thickness: list of December 2019. The colours on screen are the usual RGB values for RAL, marked as approximate.
- In which years were the three hall projects built?
- Left out: health remarks about copper, "the best-selling system in Europe", bank accounts.

## How it is made

- Code base: the plain `src/app/` layout of `bricodomo`, with new components, colours and order.
- `content/globals/parts.json`: the three lists of gutter parts, read from the positions of the text on the original pages.
  The digit for the length, the corner or the colour is filled in from the list. Every code has eight digits; check that after any change.
- `PartFinder.tsx` filters the parts by colour, shape, width and downpipe, and writes the ticked ones into an e-mail;
  the bar at the bottom opens to show the ticked parts, also those hidden by a filter, and removes them one by one.
- `Profile.tsx` draws gutter sections to scale from the DIN EN 612 table.
- Wordmark traced from the price lists. Changed photos (resized): ids 1 to 8. All others are linked.

## For the next site

- Commissioner draws the degree sign as an underlined ring that reads as "º". `globals.css` takes that one sign from the system
  with an `@font-face` limited to `unicode-range: U+B0`.
- Pages made of absolutely positioned boxes: render the saved file, collect the text with its coordinates, and join sizes and
  codes on the same line. Compare a sample with the screenshot and with the PDF catalogue.
- A product photo on pure white can cross the first screen without a frame: `clip-path` cuts its end cleanly.
