# nelsonprod (NELSON PROD SRL, Timișoara, Timiș)

Source: https://nelsonprod.ro/, read on 22 December 2026. robots.txt closes only `/wp-admin/`.
No terms page, copyright notice or "we have moved" notice on the pages read.

## Original menu and where each item went

The original menu is flat, with seven items. It is kept in the same order.

| Original | Here |
| --- | --- |
| Home | `/` (Acasă) |
| DESPRE NOI | `/despre-noi` |
| LIPIE (4 product pages) | `/lipie` |
| INGHETATA (17 product pages) | `/inghetata`, grouped by form |
| Fursecuri (16 product pages) | `/fursecuri`, grouped in biscuits, wafers and pretzels |
| CARIERE | `/cariere`; the form is linked |
| CONTACT | `/contact`; the form is linked |
| Home slide "Productie inghetata" | `/inghetata`, `/despre-noi#judete` |
| Home slide "Inghetata soft" | `/inghetata#soft` |
| Home slide "Productie lipie" | `/lipie`, section "Distribuție" |

## Open placeholders

- Places, flavours and prices of the soft ice cream machines in Timișoara.
- Allergens of the ice cream; ingredients of the biscuits.
- Prices of three biscuit boxes. The weight of the pretzels (120 g) stands only on the label in the photo.
- Opening hours, minimum order, wholesale prices, CUI and trade register number.
- The street number, landline, fax and e-mail stand only on the lipie bags in the photos. Shown with that note.

## Decisions

- No page has a date, so every price list starts with a request to phone for the current price.
- Lipie medie: 6 pieces on the page, 10 on the bag in the photo. The page's figure is shown, with a note.
- Alaska and Islanda: the page names other flavours than the packs in the photos. The page's flavours are shown, with a note.
- No count of ice cream varieties: 17 product pages, but one of them holds two products (Premium and Tutti Frutti).
- Counties: "Alba" on Despre noi, "Alba Iulia" on a home slide. We use Alba; 16 counties in both lists.
- Biscuit packs in the photos carry the brand Benei. The page says so and does not say that Nelson makes them.
- "Market leader" and the list of retail chains are given as the company's own undated statement.
- The sentence about a study on ice cream and the brain was left out.
- The scoops and the soft ice cream cones are illustrative photos used by the company. No product caption on them.
- Copies in `public/images/`: the logo (resized, outside made transparent), one lipie photo of 4.5 MB, the scoops in two smaller sizes, the share image. The rest is linked.
- Colours: the dark red and the ribbon gold of the logo. The ribbon appears once, under the first photo.

## For the next site

- Read the labels in product photos at three times their size: they can hold a weight that the text lacks, or contradict the text.
- Packshots on white with a lot of empty space: enlarge them in the page with CSS `scale` inside a box with `overflow: hidden`. Set the factor per photo, or tall packs are cut.
- A logo with a white rectangle behind it: flatten on white, then flood-fill from the corner to transparent. The white inside the outline stays, and the logo works on a dark footer.
