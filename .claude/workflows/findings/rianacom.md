# rianacom

RIANA COM S.R.L. (brand Riana), producer of coffins and coffin linings. Source: http://rianacom.ro/. Romanian only.

## Original menu and where each item went

The bar keeps its order; the product list is the one dropdown.

| Original item | Here |
| --- | --- |
| Prima pagină | `/` |
| Cine suntem | `/cine-suntem`, from the description and owner line of the official pages |
| Catalog produse: Sicrie complet echipate, Respete sicriu, Mânere sicriu | dropdown "Catalog produse", coffins first |
| Mărci produse: Kupola Stejar | in the same dropdown, to the one model of that brand |
| Lichidări de stoc | `/lichidari-stoc` (one model) |
| Oferte speciale | `/oferte-speciale` (eight models) |
| Cum comand | `/cum-comand`: by phone, with a link to the official page about the cart |
| Blog | not rebuilt |
| Contact | `/contact`, with a link to the official contact form |
| Coș, Creare cont | not rebuilt; the official "Cum cumpăr" page is linked from `/cum-comand` |
| Hartă magazin | the footer repeats the whole menu |
| ANPC | footer |
| Search | left out: 17 coffins stand on one page |

## Catalogue

- 17 coffins and 2 linings, one page each. No prices are shown: the current ones are given by phone.
- `sicriu-b` and `sicriu-cruce-aplicata` have a page each.
- "Sicriu Kupola" and "Sicriu Kupola Stejar" are two separate products. The page of the second names the first and asks visitors to phone for the difference.
- The model with three shades has "în trei nuanțe" added to its name; the two "Kupola economică" pages link to each other.
- Special offers and clearance: visitors are asked whether the offer is still valid.
- Names keep the firm's spelling.

## Questions for the firm

- What address, opening hours and e-mail should be shown?
- Company history and founding year?
- What is the difference between "Sicriu Kupola" and "Sicriu Kupola Stejar"?
- Prices, minimum order, delivery area, cost and time, payment.
- Models of handles, crucifixes, nails and nameplates sold separately.
- Dimensions of the coffins; wood and colours of Sicriu B, Cruce aplicată, Q and Stejar Degrade; the names of the three shades of the two models with a carved cross.

## For the next site

- Photos are smaller webp copies (`add-photos.mjs`), read by name in `content/photos.ts`. The records keep the page each photo comes from.
- First screen: one product photo on white, wider than the text. On phones it is cut at the right edge instead of shrinking to a strip.
- Product photos of very different proportions fit one card size: photos on white are shown whole, and long low photos stand on the colour of the ground in the picture (`strip`).
- `/manere-sicriu` has close-ups cut from the product photos, each linked to its coffin.
- A photo with the product low in the frame needs `low` in `content/products.ts`, or the card cuts it off.
- The lace edge is two CSS gradients (`.lace`).
