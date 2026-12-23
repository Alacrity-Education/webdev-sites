# Alex International (site/alexinternational)

Clothing production agent in Bucharest. Official site: https://www.alexinternational.ro/ (English only).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` |
| Services (dropdown): Pattern Making, Prototypes, Quality Control, Transport, Other Services | Same dropdown and addresses under `/services/`, with `/services` first |
| Clothing Production (dropdown): Women’s, Men’s, Children’s Clothing Production | Same dropdown and addresses under `/clothing-production/`, with `/clothing-production` first |
| Our Products (two pages of photos) | `/our-products`, one page in five groups |
| Contact, with a form | `/contact`, the highlighted button. An e-mail with the main details to fill in, phone and WhatsApp replace the form |
| Footer: GDPR Policy, Cookies Policy | Footer links to those pages on the official site |
| Links to two photo collections on Dropbox | End of `/our-products`, named as on the home page of the official site: knitted and woven styles |

## Questions for the company (box on `/contact`)

- What are the street address, the opening hours and the company registration number?
- Which production time applies? The pages say 2 to 6 weeks, with a request to confirm it.
- Do 3 to 7 days for samples and 3 to 4 days for transport apply?
- Are there photos of children's clothing, leather clothing and the factories to show?
- Is there a drawn logo? The site uses the company's name in its own typeface and colour.

## Choices

- Colour: the wine red of the company's name. Motif: a running stitch that joins the stages of an order.
- The first screen is a row of six jackets from the product photos. The pages show garments only; the children's card is a plain piece with a running stitch until the company sends photos.
- 61 of the 74 product photos are shown.
- `zigzag-dress.webp` is a resized copy. All others are linked.
- "Over 25 years" and "more than 40 factories" are the company's statements on its home page.
- The location link opens the point on the company's own map.

## For the next site

- `crop` in `content/media` shows a part of a linked photo with CSS only (`src/components/Picture.tsx`): it removes white borders and lettering without a changed copy. ImageMagick's `-trim` with `%@` gives the numbers.
- `.photos` sets photos of different proportions in rows of equal height with flexbox alone: grow and basis both follow the ratio.
