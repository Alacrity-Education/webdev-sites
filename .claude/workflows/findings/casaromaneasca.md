# casaromaneasca

Source: https://casa-romaneasca.ro/ (Romanian only), read on 22 December 2026. Seven pages plus PDF leaflets.

## Original menu and where each item went

Seven items, no groups, so the menu here is flat too. Same order, with diacritics.

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Cazare | `/cazare` (hotel and guest house; rates in the page instead of four PDFs) |
| Crama | `/crama` |
| Terasa | `/terasa` |
| Divertisment | `/divertisment` (pools, saunas, entry prices, trips) |
| Oferte si evenimente | `/oferte-evenimente` (also `#evenimente`: conference room and private events) |
| Rezervari | `/rezervari`, the highlighted button; the official form is linked, not copied |
| Footer: Contact | `/rezervari#contact` (the original page is the same as Rezervari) |
| Footer: Termeni si conditii (PDF) | `/termeni-si-conditii`, a summary with the PDF linked |
| Side column: rates, menu, pool and restaurant hours, map | home page and the page they belong to |

Grouped: the four offers for 2, 3, 4 and 5 nights are one section with one table, with all four leaflets linked.

## Questions for the owner

- Room rates for 2027; room sizes and what sets Premium, Deluxe and Executive apart; date of the pool entry prices?
- Photos of the indoor pool and saunas; prices for event halls and wedding menus; events after 2 January 2027?
- How many parking places are there? The rules of April 2026 are used (free, subject to availability).
- Is cancellation 48 hours, 14 days or 7 days? All three are shown, each with its source.
- Up to which age are children free? Rooms and pools are shown each as published.
- What are the terrace hours and season? The terrace page asks visitors to phone first.
- How long is a pool ticket valid? The table does not say "per day".
- Is the number labelled "Restaurant" the restaurant's? It is shown so.

## Useful for the next site

- All prices and their validity are in `content/globals/tarife.json`; hours are in `src/blocks/site/Hours.tsx`. `Until`, `During` and `PackageStatus` (`src/components/site/Dated.tsx`) change notices by date in the visitor's browser.
- For days on which published hours may not apply, the hours block asks the visitor to phone instead of saying "open".
- The leaflets are pictures inside PDFs: `pdftoppm`, then read every price by eye.
- The logo came out larger from a PDF (`pdfimages`) than from the web page.
- The map is OpenStreetMap data (Overpass, one query), turned into SVG with a short Python script. No library is needed: clip the river polygon to the frame.
