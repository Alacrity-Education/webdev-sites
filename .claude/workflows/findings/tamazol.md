# tamazol (TAMAZOL SRL, Satu Mare, județul Satu Mare)

Source: https://tamazol.ro/, read on 23 December 2026. No `robots.txt`, no terms page.

## Original menu and where each item went

The original menu is flat, with three items. It is kept in the same order.

| Original | Here |
| --- | --- |
| Home | `/` (Acasă) |
| Produse | `/produse`, all seven groups, each with its photos |
| Contact | `/contact` |

## Decisions

- Three pages. No text beyond what the firm publishes, no prices and no countries of origin.
- "Peste 300 de unități alimentare" is the firm's own wording; it is not turned into "shops".
- The seven groups are split in "Alimentare" and "Pentru casă", because foil and rubbish bags are not food.
- Pack sizes are read from the labels in the firm's photos, introduced by "În fotografie", with a request to phone above the list.
- All product photos are linked. `public/images/distribuire.jpg` (share image) is composed from three of them.
- The tinned food photo is shown enlarged on its label (`zoom` and `origin` in `produse.json`).
- Colours and wordmark: the green, white and lime of the firm's header. Font: Jost, close to Century Gothic.
- `public/images/judete.svg`: outlines of the two counties from geoBoundaries (ROU ADM1, CC BY 4.0), simplified. The credit under the map must stay.

## Open placeholders (on `/contact`)

Opening hours, minimum order, delivery days, tax number (CUI), trade register number.

## Questions for the firm

- Which products and pack sizes are sold now? Are there others?
- How many shops and food units are supplied today, and what kinds?
- How is an order placed, and is there a price list for shops?
- Which of the two phone numbers should come first?
- Is there a newer photo of the tinned food?
- Are there photos of the warehouse, the vehicles or the team?
- Is there a logo file?

## For the next site

- A firm with only a few portrait snapshots of products: set them side by side without gaps as a shelf, with the names as labels on its edge. They look like one picture, and each is a link.
- A landscape packshot beside portrait ones: give it two grid columns and let `object-fit: cover` fill the row height.
- geoBoundaries has county outlines under CC BY 4.0. The simplified file, reduced to whole units in an 800-unit drawing, is about 10 KB for two counties.
