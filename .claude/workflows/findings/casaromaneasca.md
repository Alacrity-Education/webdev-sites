# casaromaneasca

Source: https://casa-romaneasca.ro/ (Romanian only), read on 22 December 2026. No robots.txt, no notice against reuse in the footer or in the general rules of April 2026. Seven pages plus PDF leaflets.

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

## Open placeholders

Room rates for 2027; room sizes and what sets Premium, Deluxe and Executive apart; date of the pool entry prices;
photos of the indoor pool and saunas; prices for event halls and wedding menus; events after 2 January 2027.

## Which source was used where official pages differ

- Parking: the rules of April 2026 (free, subject to availability); the older page text gives a number of places.
- Cancellation: 48 hours or 14 days in the rules, 7 days in the package leaflets. All three are shown, each with its source.
- Free children: up to 6 years for rooms, "până la 7 ani" for the pools. Shown as published, each in its place.
- Terrace: the home page gives daily hours for restaurant and terraces; the rules of April 2026 mention an operating period without dates. The terrace page says so and asks visitors to phone first.
- Pool entry prices are published without saying how long a ticket is valid, so the table does not say "per day".
- Restaurant phone: labelled "Restaurant" on all pages except the booking form.

## Useful for the next site

- All prices and their validity are in `content/globals/tarife.json`; hours are in `src/blocks/site/Hours.tsx`. `Until`, `During` and `PackageStatus` (`src/components/site/Dated.tsx`) change notices by date in the visitor's browser.
- For days on which published hours may not apply, the hours block asks the visitor to phone instead of saying "open".
- The leaflets are pictures inside PDFs: `pdftoppm`, then read every price by eye.
- The logo came out larger from a PDF (`pdfimages`) than from the web page.
- The map is OpenStreetMap data (Overpass, one query), turned into SVG with a short Python script. No library is needed: clip the river polygon to the frame.
