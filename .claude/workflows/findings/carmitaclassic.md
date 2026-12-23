# carmitaclassic (CARMITA CLASSIC SRL, brand Green Natural Oil, Alba Iulia, Alba)

Source: https://carmitaclassic.ro/, read on 23 December 2026. robots.txt has no rules. No terms page, no copyright
notice and no "we have moved" notice. `www.uleivegetalpur.ro` is the firm's second address, with the same content.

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
- Only composition, making, use and storage are shown. Health effects are left out; the firm's warnings
  (parsley, poppy, mustard, clove and thyme oil, poppy seed and apricot kernel powder) are all kept, also on the promotions page.
- The street address comes from product labels, not from the contact page, so it is shown as such.
- Products without a photo of their own get a drawn label with their name. The plain unlabelled bottle is not used.
- Colours: the dark green and lime of the seal. The arch is the frame of the firm's labels, in the colour each label has.
- Copies in `public/images/`: the seal, five jars and one flour bag in two sizes, the share image. The rest is linked.

## Questions for the firm

- Is the address on the labels open to customers?
- Is "Semințe de cânepă pisate" sold as crushed seeds or as flour? Is "Cătină deshidratată" made of seeds or of fruit?
- The freezer test says a pure oil thickens; the sesame oil page says that oil does not harden in the cold. Is this right?
- Does the caution about cyanates on the apricot kernel powder also apply to the apricot kernel butter?
- Are the three promotions still running?

## For the next site

- Data in one file: `content/globals/catalog.json` feeds the shelves, the plant index, the search, the recommended
  products and the promotions, so a price is written once.
- A shop with many packs reads better grouped by product, with one row per pack.
- Food shops often mix warnings into long health texts. Search every product text for "contraindic", "nu este indicat",
  "nu se consumă", "prudență" and "cantități mari" before you shorten it.
- Enlarge the labels before choosing a big photo: small print on them can carry health claims.
