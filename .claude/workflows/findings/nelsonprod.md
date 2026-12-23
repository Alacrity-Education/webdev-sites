# nelsonprod (NELSON PROD SRL, Timișoara, Timiș)

Source: https://nelsonprod.ro/, read on 22 December 2026. `robots.txt` allows the pages used.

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

## Decisions

- Every price list starts with a request to phone for the current price.
- No count of ice cream varieties is given; one product page holds two products (Premium and Tutti Frutti).
- Biscuit packs in the photos carry the brand Benei. The page says so and does not say that Nelson makes them.
- No list of retail chains.
- The scoops and the soft ice cream cones are illustrative photos used by the company. No product caption on them.
- Copies in `public/images/`: the logo (resized, outside made transparent), one lipie photo of 4.5 MB, the scoops in two smaller sizes, the share image. The rest is linked.
- Colours: the dark red and the ribbon gold of the logo. The ribbon appears once, under the first photo.

## Questions for the firm

- How many pieces does the 700 g lipie bag hold today?
- Which flavours do Alaska and Islanda have today?
- Which shops and chains sell the products today?
- Where are the soft ice cream machines in Timișoara, and what are their flavours and prices?
- What are the allergens of the ice cream and the ingredients of the biscuits?
- What are the prices of the three biscuit boxes and the weight of the pretzels?
- What are the opening hours, minimum order, wholesale prices, CUI and trade register number?
- What are the street number, fax and e-mail? The contact page here gives what the company's contact page gives.

## For the next site

- Read the labels in product photos at three times their size and turn what they add into questions for the firm.
- Packshots on white with a lot of empty space: enlarge them in the page with CSS `scale` inside a box with `overflow: hidden`. Set the factor per photo, or tall packs are cut.
- A logo with a white rectangle behind it: flatten on white, then flood-fill from the corner to transparent. The white inside the outline stays, and the logo works on a dark footer.
