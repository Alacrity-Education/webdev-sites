# carmitaclassic (CARMITA CLASSIC SRL, brand Green Natural Oil, Alba Iulia, Alba)

Source: https://carmitaclassic.ro/, read on 23 December 2026. robots.txt has no rules; no ban
on reuse was found. `www.uleivegetalpur.ro` is the firm's second address, with the same content.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa (recommended products; the bare address shows the company text) | `/`, `/despre-noi` |
| Produse (group only) | group with the same six items, plus `/produse` (all products by plant, with search) |
| - Uleiuri presate la rece | `/uleiuri-presate-la-rece` |
| - Faini din seminte | `/fainuri-din-seminte` |
| - Unturi vegetale | `/unturi-vegetale` |
| - Creme | `/creme` |
| - Uleiuri cosmetice (uz extern) | `/uleiuri-cosmetice` |
| - Oțet | `/otet` |
| Promoții | `/promotii` |
| Rețete | `/retete`, plus the two recipes printed on product pages (pesto, humus) |
| Contact | `/contact` |
| Coșul meu / finalizare comandă (header button) | link to the existing cart |
| Telefon vânzări (header) | the highlighted button |

`/despre-noi` is linked from the home page and the footer, so the menu stays as it was.

## Open placeholders

- Allergens (`/produse`); composition and use of the flax seed butter (`/unturi-vegetale`).
- Photos and the full ingredient list of the creams (`/creme`); sun protection factor of the beach oil (`/uleiuri-cosmetice`).
- Opening hours, payment methods, delivery time, pick-up (`/contact`).

## Decisions

- 86 packs are grouped in 59 products. Each pack keeps its own price and its own link to the firm's shop.
- Prices, promotions and delivery charges are dated 23 December 2026, with a request to phone first.
- Only composition, making, use and storage are shown, without health effects. All warnings of the firm
  (parsley, poppy, mustard, clove and thyme oil, poppy seed and apricot kernel powder) are kept, also on the promotions page.
- The street address comes from the product labels and carries a request to phone first.
- Products without a photo get a drawn label with their name.
- Colours: the dark green and lime of the seal. The arch is the frame of the firm's labels, in the colour each label has.
- Copies in `public/images/`: the seal, five jars in two sizes, the share image, the top of nine flour labels (`-eticheta`: seal,
  weight, name) and five small photos of packs (`-mic`). `"fit": "contain"` in a media file shows the whole picture. The rest is linked.

## Questions for the firm

- Is the address on the labels open to customers?
- Is "Semințe de cânepă pisate" sold as crushed seeds or as flour? Is "Cătină deshidratată" made of seeds or of fruit?
- Is sesame oil the only exception in the freezer test? The page names it.
- Does the caution about cyanates on the apricot kernel powder also apply to the apricot kernel butter?
- Which promotions are running?
- Can the firm send photos of the flour packs?

## For the next site

- Data in one file: `content/globals/catalog.json` feeds the shelves, the plant index, the search, the recommended
  products and the promotions, so a price is written once.
- A shop with many packs reads better grouped by product, with one row per pack.
- Search every product text for "contraindic", "nu este indicat", "nu se consumă", "prudență" and "cantități mari" before you shorten it, so that no warning is lost.
- Enlarge label pictures before you use them and read the small print. Show the top of the label or a small copy.
