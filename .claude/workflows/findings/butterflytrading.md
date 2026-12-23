# butterflytrading

Redesign prototype for Butterfly Trading (releases of live butterflies at events), read on 23 December 2026. Official site: https://butterflytrading.ro/
Romanian only, four pages. Plain CSS and a few own blocks; the page skeleton was borrowed from `site/scalaevents`.

## Original menu and where each item went

The original menu is flat, so there are no dropdowns here.

| Original | Here |
| --- | --- |
| Eliberari fluturi (home page) | Eliberări fluturi `/` |
| Lista Preturi | Listă prețuri `/lista-preturi` |
| Galerie Foto (a picture on the home page, not in the menu) | Galerie foto `/galerie-foto`, now also in the menu |
| Contact | Contact `/contact` |

## Open placeholders

- Currency of the prices: the list gives figures only. Marked "De completat" on the price page.
- Prices for the next season: the newest list is headed "Preturi Sezon 2025", so the heading keeps the year and visitors are asked to phone.
- Not published, so left out: delivery area and cost, how early to order, payment, price of the displays and of personalised packaging, the alternatives for bad weather.

## Decisions

- Texts are the company's own, with diacritics and small typing errors corrected. The sentence about healthy butterflies keeps the company's own scope.
- The October 2025 discounts have ended and are not shown.
- "Only packages with mixed butterflies are still available" belonged to the 2025 season. The page says only that the packages in that list are mixed.
- The company's site does not mention exhibitions, so the pages do not either.
- The address is a registered office, labelled "Sediu social", without a map.
- Seven gallery photos are left out: three carry a newspaper's or news site's mark, four show another company's brand (a venue). One more (PIC026) is nearly the same as PIC035.
- Photographers' marks stay visible, so marked photos (PIC025, PIC034, PIC035) are shown uncropped. No photo is captioned with a person or a place.
- Colours: charcoal and sand from the logo. The logo's double frame is used once, around the contact card. Font: Ysabeau Office (lining figures, has ș and ț).
- The price table draws the butterflies of each package, 25 on a line (`src/blocks/PriceList.tsx`, `public/fluture.svg`).
- Changed copies in git: `public/foto/` (two photos over 1 MB, made smaller), the logo traced as shapes, and the share image made from it. All other photos are linked.

## For the next site

- A logo of 300 px traces well with `potrace` when each tone is traced separately: enlarge 10 times, one threshold for the outline, one for the lighter pattern.
- A table with a drawing in it can grow past its column and into the gap without widening the page, so an overflow test passes. Look at it between 960 and 1280 px.
- A gallery in CSS columns ends unevenly. Add up height / width per column and order the photos so that the sums are close.
