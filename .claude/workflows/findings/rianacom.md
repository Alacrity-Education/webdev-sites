# rianacom

RIANA COM S.R.L. (brand Riana), producer of coffins and coffin linings. Official site: http://rianacom.ro/ (Romanian only).
Read on 23 December 2026. robots.txt allows reading outside the cart, account and admin pages; no terms page or copyright notice.

## Original menu and where each item went

The bar has seven entries without dropdowns; a product list stands beside every page. The product list is now the one dropdown.

| Original item | Here |
| --- | --- |
| Prima pagină | `/` |
| Cine suntem | `/cine-suntem`, from the description and owner line of the official pages |
| Catalog produse: Sicrie complet echipate, Respete sicriu, Mânere sicriu | dropdown "Catalog produse", coffins first |
| Mărci produse: Kupola Stejar | in the same dropdown, to the one model of that brand |
| Lichidări de stoc | `/lichidari-stoc` (one model) |
| Oferte speciale | `/oferte-speciale` (eight models) |
| Cum comand | `/cum-comand`: by phone, with a link to the official page about the cart |
| Blog | left out: no articles of the company |
| Contact | `/contact`, with a link to the official contact form |
| Coș, Creare cont | not rebuilt; the official "Cum cumpăr" page is linked from `/cum-comand` |
| Hartă magazin | the footer repeats the whole menu |
| ANPC | footer |
| Search | left out: 17 coffins stand on one page |

## Catalogue

- 17 coffins and 2 linings, one page each. No prices are shown: the current ones are given by phone.
- One official listing shows two coffins whose names stand only in the photos: `sicriu-b` and `sicriu-cruce-aplicata`.
- "Sicriu Kupola" and "Sicriu Kupola Stejar" have the same photos and brand, so they are one page, which names both.
- Two different models are both called "Sicriu Kupola economică". The one from listing 19 has "în trei nuanțe" added, and each page links to the other.
- "Kupola" follows the product names; the photo labels say "Cupola".
- "C+I", "DG" and "OCT" are not explained officially and are left as they are.

## Placeholders for the company

- Address, opening hours, e-mail.
- Company history, and the year from which the "20 de ani de experiență" on the official home page are counted.
- Prices, minimum order, delivery area, cost and time, payment.
- Models of handles, crucifixes, nails and nameplates sold separately.
- Dimensions of the coffins; wood and colours of Sicriu B, Cruce aplicată, Q and Stejar Degrade; the names of the three shades of the two models with a carved cross.

## Useful for the next site

- Photos are smaller webp copies (`add-photos.mjs`), read by name in `content/photos.ts`. The records keep the page each photo comes from.
- First screen: one product photo on white, wider than the text. On phones it is cut at the right edge instead of shrinking to a strip.
- Product photos of very different proportions fit one card size: photos on white are shown whole, and long low photos stand on the colour of the ground in the picture (`strip`).
- A category without products can still show something true: `/manere-sicriu` has close-ups cut from the product photos, each linked to its coffin.
- A photo with the product low in the frame needs `low` in `content/products.ts`, or the card cuts it off.
- The lace edge is two CSS gradients (`.lace`).
