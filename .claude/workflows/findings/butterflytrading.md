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

- Currency of the prices. Marked "De completat" on the price page.
- Prices for the next season; the heading keeps the year 2025 and visitors are asked to phone.

## Decisions

- Texts are the company's own, with diacritics.
- The page says that the packages in the list are mixed.
- The address is a registered office, labelled "Sediu social", without a map.
- The pages show butterflies, boxes and couples; no guests, children or marks of other firms.
- No photo is captioned with a person or a place.
- Colours: charcoal and sand from the logo. The logo's double frame is used once, around the contact card. Font: Ysabeau Office (lining figures, has ș and ț).
- The price table draws the butterflies of each package, 25 on a line (`src/blocks/PriceList.tsx`, `public/fluture.svg`).
- Changed copies in git: `public/foto/` (two photos over 1 MB, made smaller, and one cropped), the logo traced as shapes, and the share image made from it. All other photos are linked.

## For the next site

- A logo of 300 px traces well with `potrace` when each tone is traced separately: enlarge 10 times, one threshold for the outline, one for the lighter pattern.
- A table with a drawing in it can grow past its column and into the gap without widening the page, so an overflow test passes. Look at it between 960 and 1280 px.
- A gallery in CSS columns ends unevenly. Add up height / width per column and order the photos so that the sums are close.

## Questions for the company

- Which currency and which prices apply for the next season?
- What are the delivery area and cost, and how early should visitors order?
- What do the displays and personalised packaging cost?
- Which photos may be shown?
