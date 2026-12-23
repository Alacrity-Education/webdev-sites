# agrimex (AGRIMEX 2000, Slatina)

Source: http://agrimex.ro/, read on 23 December 2026. Four pages; the server dates them 14 June 2010.
No robots.txt rules, no terms page, no copyright notice, no notice of a move.

## Original menu (flat, no groups) and where it went

| Original | Here |
| --- | --- |
| Home | `/` |
| Despre noi | `/despre-noi` |
| Informații | `/contact`, labelled "Informații și contact" |
| Contact (no text found) | the same page, `/contact` |
| Produse | `/produse` |
| Istoria firmei (no text found) | placeholder at the end of `/despre-noi` |

## Choices

- Code skeleton from `site/gtmexpres`; menu from `parts/`. Own blocks: `Services`, `Products`, `Counties`, `Notice`.
- No drawn logo exists: name and slogan are set as text. The striped green banner became the drawn field and the strip above the footer.
- Pictures are small (up to 320 x 400 px), so they are shown at that size or smaller, as converted copies. The first screen is a drawing.
- The product list, the managers and the years of experience carry the date of the source page and a request to phone. The date is the server's "last modified" date; the pages show none, so the text says "modificate ultima dată".
  Superlatives and current price claims were left out; the lower-priced range is told only as the firm's past, with the date.
- The home page of the source speaks of Oltenia; its "Despre noi" page lists Argeș, Dolj, Olt, Teleorman and Vâlcea. The list is used.
- Names are written without diacritics, as in the source.

## Open placeholders

Opening hours, mobile number, billing data, how to order; list of field works, machinery and rates; current products,
seed varieties, packs and prices; history of the firm; photos of the premises, machines and field work.

## For the next site

- A two-line text wordmark, the phone button and the menu button do not fit at 375 px with a 24 px wordmark. Measure the header there, not only at 320 px.
- An SVG with `overflow: visible` lets parts of a drawing (trees) rise beside the text without a second layer.

## Questions for the company

- Are the product list, the names and jobs of the team and the years of experience (46 in farming, 12 in distribution) still current? The source pages date from 14 June 2010.
- Which counties are served today? One page speaks of Oltenia, another lists five counties.
- What is on offer today? The offer and the counties are dated 2010.
